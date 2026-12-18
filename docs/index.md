---
title: Redis Lando Plugin
description: Add a highly configurable redis service to Lando for local development with all the power of Docker and Docker Compose.
next: ./config.html
---

# Redis

[Redis](https://redis.io/) is an open source, in-memory and typed data structure store, used as a database, cache and message broker.

You can easily add it to your Lando app by adding an entry to the [services](https://docs.lando.dev/services/lando-3.html) top-level config in your [Landofile](https://docs.lando.dev/).

```yaml
services:
  myservice:
    type: redis:7.4
```

## Supported versions

*   [8](https://hub.docker.com/_/redis)
*   [8.12](https://hub.docker.com/_/redis)
*   [8.10](https://hub.docker.com/_/redis)
*   [8.8](https://hub.docker.com/_/redis)
*   [8.6](https://hub.docker.com/_/redis) *(legacy)*
*   [8.4](https://hub.docker.com/_/redis) *(legacy)*
*   [8.2](https://hub.docker.com/_/redis)
*   [8.0](https://hub.docker.com/_/redis) *(legacy)*
*   **[7.4](https://hub.docker.com/_/redis)** **(default)**
*   [7.2](https://hub.docker.com/_/redis)
*   [7](https://hub.docker.com/_/redis)
*   [7.0](https://hub.docker.com/_/redis) *(legacy)*
*   [6](https://hub.docker.com/_/redis)
*   [6.2](https://hub.docker.com/_/redis)
*   [6.0](https://hub.docker.com/_/redis) *(legacy)*
*   [5](https://hub.docker.com/_/redis) *(legacy)*
*   [5.0](https://hub.docker.com/_/redis) *(legacy)*
*   [4](https://hub.docker.com/_/redis) *(legacy)*
*   [4.0](https://hub.docker.com/_/redis) *(legacy)*
*   [2.8](https://hub.docker.com/_/redis) *(legacy)*
*   [custom](https://docs.lando.dev/services/lando-3.html#overrides)

## Patch versions

::: warning Not officially supported!
While we allow users to specify patch versions for this service, they are not *officially* supported, so if you use one, YMMV.
:::

To use a patch version, you can do something as shown below:

```yaml
services:
  myservice:
    type: redis:7.4.2
```
