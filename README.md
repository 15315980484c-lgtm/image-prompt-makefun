# image-prompt-makefun

![make.fun](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438.svg)
![rank](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/15315980484c-lgtm/image-prompt-makefun/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/15315980484c-lgtm/image-prompt-makefun/reward.svg)

A reusable image-generation prompt that forces a concrete visual detail
instead of relying on generic quality words. It writes a two-line entry to
`/output/entry.txt`.

> [subject], eye-level, hard light from left, worn edge, one visible scuff, plain wall behind
>
> Forced: one scuff in side light.

## Run

```sh
node main.ts
```

## Test

```sh
node --test main.test.ts
```

## License

MIT
