# Calculation sources

Palace and star placement use SylarLong's iztro 2.5.8 under the MIT license (https://github.com/SylarLong/iztro). The equation of time uses OpenFate's MIT-licensed true-solar-time 4.0.2 (https://github.com/openfate-ai/true-solar-time). Dependency licenses accompany their respective packages. The public profile uses iztro's Zhongzhou placement algorithm and the published package's default transformation table. The sample birth inputs are synthetic.

The bundled iztro 2.5.8-openfate.1 archive contains the original MIT-licensed iztro 2.5.8 files. OpenFate changed two fields in its npm manifest, the package version and the i18next dependency (26.7.2). Star placement, translation tables and all executable upstream files are identical to the original package. Run `python3 scripts/prepare-iztro.py --verify` to compare every file with the integrity-checked upstream tarball.
