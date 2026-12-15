# Optional model suggestions

The browser brief and normal CLI require no model or network. This separate server-local CLI exercise supplies only fictional catalogue inputs and returns clarification questions and a draft specification. Treat both as suggestions for a reviewer. Model output never supplies an approval, runs tools, reads project files, changes a repository or deploys a site.

- Offline default: `node bin/framework.mjs ideas`. No key, no network.
- OpenAI: set `OPENAI_MODEL` and `OPENAI_API_KEY` only in the local environment, then explicitly run `node bin/framework.mjs ideas openai`. This calls the official [Chat Completions endpoint](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create), may incur charges, and requires a model that supports the parameters in the sample. No credentials in Git, command arguments, or client code.
- Local compatible API: run a model server on loopback, set `LOCAL_LLM_MODEL` (and optionally `LOCAL_LLM_PORT`, default `11434`), then run `node bin/framework.mjs ideas local`. The connector targets only `127.0.0.1`; it never forwards a hosted key to the local service. A compatible endpoint must return a complete JSON text response in the expected shape.

The code rejects malformed or oversized responses, limits request duration, and marks draft output as pending review. It does not process a real customer brief. Transport and failure handling are tested with mocked fetch responses; access to a paid or local model is not validated by these tests. No Anthropic-specific adapter is included.
