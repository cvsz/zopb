# Findings: models.json + models-free.json + validated

## models.json - EXISTS and is actively used

The `models.json` file is referenced in 4 key locations:

1. **`scripts/provider-detection-e2e.ts:325`**
   - `const copy = join(cache, "opencode", "models.json");`
   - Writes model catalog to opencode cache directory

2. **`scripts/team-api-routes-e2e.ts:1049`**
   - `writeFileSync(join(root, "cache", "opencode", "models.json"), JSON.stringify(OPENCODE_CATALOG));`
   - Writes the full OpenCode catalog to cache

3. **`src/main/model-visibility.ts:72-73`**
   - `join(cache, "opencode", "models.json")` - used for model visibility cache paths
   - `...(confined ? [join(confined, "opencode", "models.json")] : [])` - confined model visibility

4. **`src/backend/provider-drivers.ts:699`**
   - `signInFiles: () => ["auth.json", "models.json"].map((name) => join(piAgentDirectory(), name))`
   - Lists `models.json` as a sign-in file in the agent directory

**models.json structure**: Maps provider names to model IDs with context/output limits, e.g.:

```json
{
  "google": {
    "models": {
      "gemini-3.8-flash": {
        "limit": { "context": 1048576, "output": 65536 }
      }
    }
  }
}
```

## models-free.json - DOES NOT EXIST

The file `models-free.json` is **not present** in the codebase. However, free models functionality exists through:

### Free Models Implementation

1. **`src/backend/cline-free-models.ts`**
   - Fetches recommended free models from `https://api.cline.bot/api/v1/ai/cline/recommended-models`
   - Falls back to hardcoded `CLINE_FREE_MODEL_FALLBACKS` and `CLINE_PASS_MODEL_FALLBACKS`
   - Returns `AcpModel[]` with tier, name, description, reasoning efforts

2. **`packages/contracts/src/agent-providers.ts`**
   - `OPENCODE_RECOMMENDED_FREE_MODELS`: `["opencode/beam-free", "opencode/big-pickle", "opencode/glm-5.3-flash-free"]`
   - `isFreeOpencodeModel(id, name)`: validates if a model is free tier
   - `isFreeOpencodeModelName(name)`: checks if name ends with "free" (regex `/\bfree$/i`)

3. **`scripts/opencode-free-models-bench.ts`**
   - `freeModels(cli)`: runs `opencode models --standalone` and filters free models
   - Uses `isFreeOpencodeModel()` to identify free models

**Free model IDs** currently defined:

- `opencode/beam-free` (default)
- `opencode/big-pickle`
- `opencode/glm-5.3-flash-free`

## validated References

The term "validated" appears throughout the codebase but **not specifically as a `models.json` validation status**. Key contexts:

### Schema Validation (model checking)

- `isAgentModel(model)`: validates agent model IDs
- `isFreeOpencodeModel(id, name)`: validates free tier models
- `isVoiceModelId(modelId)`: validates voice model IDs
- `isDiscoverModelsResult(value)`: validates model list responses

### Directory/Event Invalidation

- `directoryInvalidated`: triggered when a directory is invalidated
- `conversation-invalidated`: event type for conversation invalidation
- `queue-invalidated`: event type for queue invalidation

### Install Validation

- `installValidatedTree(source, destination)` in `scripts/runtime-install.ts`:
  - Atomically copies and replaces a directory tree
  - Uses temp directory, rm, cp, then rename for atomic update

### Database Validation

- `validateMigrationRegistry()`: validates migration registry integrity
- `validateAppliedVersions(versions)`: validates applied migration versions

## Recommendations

### If you need `models-free.json`:

Create it based on the existing free models configuration from `packages/contracts/src/agent-providers.ts`:

```json
{
  "freeModels": [
    {"id": "opencode/beam-free", "name": "OpenCode Beam Free"},
    {"id": "opencode/big-pickle", "name": "OpenCode Big Pickle"},
    {"id": "opencode/glm-5.3-flash-free", "name": "OpenCode glm-5.3 Flash Free"}
  ],
  "isFreeModel": (modelId) => /^opencode\//.test(modelId) && modelId.endsWith("-free")
}
```

### If you need to update `models.json`:

Run the scripts that write to `cache/opencode/models.json`:

- `scripts/team-api-routes-e2e.ts` writes `OPENCODE_CATALOG`
- Ensure the catalog is up-to-date before writing

### Validation approach:

Use existing schema validators rather than creating a new validation file:

- `isAgentModel()` for agent model validation
- `isFreeOpencodeModel()` for free model detection
- Effect schema decoding at boundaries
