import { createFileRoute } from "@tanstack/solid-router";
import { isCreditMediaJobId } from "@zopb/contracts/credit-media";
import { sourceText } from "@zopb/i18n/source";
import { Effect } from "effect";
import { runApiResponse } from "../../../../../server/effect-runtime";
import {
  apiError,
  creditMediaErrorResponse,
  json,
  requestCreditMedia,
  requestCreditMediaPayer,
} from "../../../../../server/request-auth";

export const Route = createFileRoute("/v1/media/jobs/$jobId/")({
  server: {
    handlers: {
      GET: ({ request, params }) =>
        runApiResponse(
          Effect.gen(function* () {
            const caller = yield* requestCreditMediaPayer(request);
            if (!caller) return apiError(401, "unauthorized", sourceText("error.billing.mediaSignInRequired"));
            if (!isCreditMediaJobId(params.jobId))
              return apiError(404, "media_job_not_found", sourceText("error.billing.mediaJobNotFound"));
            return json(yield* requestCreditMedia().job(caller.payer, params.jobId));
          }),
          creditMediaErrorResponse,
        ),
    },
  },
});
