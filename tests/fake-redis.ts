/** Just enough Redis over REST for the commands the game uses. */
export function fakeRedis() {
  const hashes = new Map<string, Map<string, string>>();
  const sets = new Map<string, Set<string>>();
  const sorted = new Map<string, Map<string, number>>();
  const strings = new Map<string, string>();
  const at = <T>(store: Map<string, T>, key: string, make: () => T): T => {
    if (!store.has(key)) store.set(key, make());
    return store.get(key)!;
  };
  const hash = (key: string) => at(hashes, key, () => new Map<string, string>());
  const set = (key: string) => at(sets, key, () => new Set<string>());
  const zset = (key: string) => at(sorted, key, () => new Map<string, number>());

  function run([name, key, ...args]: string[]): unknown {
    switch (name) {
      case "SET":
        if (args.includes("NX") && strings.has(key)) return null;
        strings.set(key, args[0]);
        return "OK";
      case "GET":
        return strings.get(key) ?? null;
      case "HINCRBY": {
        const next = Number(hash(key).get(args[0]) ?? 0) + Number(args[1]);
        hash(key).set(args[0], String(next));
        return next;
      }
      case "HSET":
        hash(key).set(args[0], args[1]);
        return 1;
      case "HSETNX":
        if (!hash(key).has(args[0])) hash(key).set(args[0], args[1]);
        return 1;
      case "HDEL":
        return args.filter((field) => hash(key).delete(field)).length;
      case "HGETALL":
        return [...hash(key)].flat();
      case "HMGET":
        return args.map((field) => hash(key).get(field) ?? null);
      case "SADD": {
        const isNew = !set(key).has(args[0]);
        set(key).add(args[0]);
        return Number(isNew);
      }
      case "SREM":
        return Number(set(key).delete(args[0]));
      case "SCARD":
        return set(key).size;
      case "SMEMBERS":
        return [...set(key)];
      case "ZINCRBY": {
        const next = (zset(key).get(args[1]) ?? 0) + Number(args[0]);
        zset(key).set(args[1], next);
        return String(next);
      }
      case "ZREM":
        return Number(zset(key).delete(args[0]));
      case "ZREVRANGE":
        return [...zset(key)].sort((a, b) => b[1] - a[1]).flatMap(([member, score]) => [member, String(score)]);
      case "ZMSCORE":
        return args.map((member) => (zset(key).has(member) ? String(zset(key).get(member)) : null));
      case "EXPIRE":
      case "ZREMRANGEBYRANK":
        return 1;
      default:
        throw new Error(`fakeRedis has no ${name}`);
    }
  }

  return async (_url: string, init: { body: string }) => ({
    ok: true,
    json: async () => (JSON.parse(init.body) as unknown[][]).map((command) => ({ result: run(command.map(String)) })),
  });
}
