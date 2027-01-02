# 4.3-RC12.1 · Release candidate

- Trace regressions in unchanged consumers with the standalone Change Impact skill or the built-in impact check.
- Review locally with one fresh worker by default. Choose your model in the IDE. Automatic budget routing has been removed.
- Use isolated temporary test output when permitted. Linked pull requests remain static.
- Start with the short README. Advanced settings and evidence options are in the [guide](.github/skills/rakuna-frontend-code-review/GUIDE.md).

## Upgrade from RC12

Replace both skill folders instead of overlaying old files. If you installed budget agents manually, move the two obsolete Rakuna budget profiles outside the active agents folder. Preserve any local modifications first. The separate Mac installer backs up recognized profiles automatically.

Open a fresh chat after upgrading. Agent titles and model selection depend on the host. Verify findings before using them in a merge decision.
