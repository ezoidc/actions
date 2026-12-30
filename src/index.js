import * as core from '@actions/core';

export default async function run({ mode }) {
  const { EZOIDC_TOKEN, EZOIDC_HOST } = process.env;

  try {
    const audience = core.getInput('audience'),
      token = core.getInput('token') || EZOIDC_TOKEN || (await core.getIDToken(audience)),
      baseURL = core.getInput('host') || EZOIDC_HOST || audience,
      headers = {
        Authorization: `Bearer ${token}`,
        'User-Agent': `ezoidc/actions/${mode}`,
      },
      response = await fetch(`${baseURL}/ezoidc/1.0/variables`, { headers }),
      body = await response.json();

    if (response.status !== 200) {
      core.error(body.reason);
      core.error(body.error);
      process.exitCode = 1;
    } else {
      for (let variable of body.variables) {
        if (variable.value?.string === undefined) {
          core.warning(`variable ${variable.name} has no value`);
          continue;
        }

        if (variable.redact !== false) {
          core.setSecret(variable.value.string);
        }

        if (mode === 'env') {
          if (variable.export) {
            core.exportVariable(variable.export, variable.value.string);
            core.info(`exported ${variable.name} as ${variable.export}`);
          }
        } else {
          core.setOutput(variable.name, variable.value.string);
          core.info(`set output ${variable.name}`);
        }
      }

      if (body.variables.length == 0) {
        core.warning("no variables were allowed");
      }
    }
  } catch (err) {
    core.setFailed(err?.message || String(err));
  }
}
