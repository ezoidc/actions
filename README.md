# GitHub Actions for ezoidc

## `ezoidc/actions/env`

Set environment variables in a workflow job from an ezoidc server. By default, the action will request a token from the GitHub OIDC provider using the provided `audience`. For example:

```yaml
- uses: ezoidc/actions/env@v2
  with:
    audience: https://test.ezoidc.dev
```

If a token was already created, it can be provided with the `token` input or `EZOIDC_TOKEN` environment variable.

```yaml
- uses: ezoidc/actions/env@v2
  with:
    token: ${{ env.EZOIDC_TOKEN }}
```

If the audience is not a valid URL that can be reached by the workflow, the address of the server can be overridden with the `host` input or `EZOIDC_HOST` environment variable.

```yaml
- uses: ezoidc/actions/env@v2
  with:
    audience: cluster.local
    host: https://test.ezoidc.dev
```

### Inputs

| Name | Description | Default |
| --- | --- | --- |
| `audience` | The token's audience | `""` |
| `token` | An existing token to use for authentication | `""`|
| `host` | Override the address of the server | `""` |

## `ezoidc/actions/output`

Set workflow outputs from an ezoidc server, using each variable's name as the output name. It accepts the same inputs as `ezoidc/actions/env`:

```yaml
- uses: ezoidc/actions/output@v2
  id: variables
  with:
    audience: https://test.ezoidc.dev
- run: echo "make use of $VARIABLE"
  env:
    VARIABLE: ${{ steps.variables.outputs.variable }}
```

### Inputs

| Name | Description | Default |
| --- | --- | --- |
| `audience` | The token's audience | `""` |
| `token` | An existing token to use for authentication | `""`|
| `host` | Override the address of the server | `""` |
