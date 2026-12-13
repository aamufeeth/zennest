// @ts-ignore - generated during build
import openNextHandler from "./.open-next/worker.js";

interface CfScheduledController {
  cron: string;
  scheduledTime: number;
  noRetry(): void;
}

interface CfExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

export default {
  async fetch(
    request: Request,
    env: Record<string, any>,
    ctx: CfExecutionContext
  ) {
    return openNextHandler.fetch(request, env, ctx);
  },
};
