# Adaptation Forecasting Observatory

A reproducible interactive platform for designing, simulating, analysing, and communicating large-scale experimental adaptation studies in *Caenorhabditis remanei*.

The application combines experimental design, population-genetic simulation, phenotypic forecasting, model benchmarking, power analysis, and literature-grounded interpretation in a single browser-based environment.
<img width="1535" height="1024" alt="Adaptationforecasting observatory" src="https://github.com/user-attachments/assets/b9b4e9db-efca-4907-82e6-b6fb96b8971b" />
## Overview

The project explores whether adaptive outcomes can be predicted prospectively from:

- founder genetic composition;
- environmental history;
- effective population size;
- early genomic trajectories;
- early phenotypic measurements;
- environmental severity and volatility;
- epistatic interactions;
- multimodal biological data.

The central forecasting task is:

> Given the starting population, environmental conditions, demography, and observations from the first generations, can a model predict later genomic, phenotypic, and population-level outcomes?

The current implementation uses synthetic datasets informed by peer-reviewed literature. Simulated outputs are intended for programme design, method development, benchmarking, and hypothesis generation. They are not empirical biological findings.

## Main Features

### Experimental Design

The design module supports:

- multiple founder populations;
- multiple selective environments;
- configurable replication;
- user-defined effective population size;
- adjustable experiment duration;
- blind challenge populations;
- pooled sequencing schedules;
- nested phenotyping and multiomics strategies.

### Interactive Adaptation Simulation

The simulator models:

- relative fitness;
- survival probability;
- reproductive output;
- developmental timing;
- heterozygosity;
- census population size;
- extinction risk;
- environmental severity;
- environmental volatility;
- founder diversity;
- epistatic effects;
- demographic drift.

Users can change the experimental parameters and immediately inspect the resulting trajectories.

### Blind Forecasting Challenge

The forecasting module provides a competition-style framework for comparing:

- mechanistic baselines;
- random forests;
- gradient-boosting models;
- state-space models;
- multimodal ensemble models.

Models are compared using:

- mean absolute error;
- root mean squared error;
- trajectory agreement;
- endpoint prediction;
- ranking performance;
- calibration-oriented interpretation.

### Power and Scale Analysis

The power module examines how inference changes with:

- number of replicate populations;
- effective population size;
- selection strength;
- number of independent adaptation trajectories;
- weak, moderate, and strong locus effects;
- out-of-distribution test conditions.

### Measurement Hierarchy

The application separates measurements into practical tiers.

#### Every Transfer

- population abundance;
- survival;
- reproduction;
- developmental stage;
- sex ratio;
- environmental conditions;
- contamination checks.

#### Every Few Generations

- pooled whole-genome sequencing;
- founder-haplotype frequency estimates;
- behavioural phenotyping;
- morphology;
- developmental distributions.

#### Sentinel Populations

- RNA sequencing;
- ATAC sequencing;
- small-RNA sequencing;
- targeted metabolomics;
- targeted proteomics;
- common-garden assays.

#### Deep-Mechanistic Subset

- single-worm measurements;
- single-cell analysis;
- long-read sequencing;
- tissue-specific reporters;
- controlled crosses;
- causal reconstruction of candidate variants.

## Scientific Rationale

*Caenorhabditis remanei* is well suited to experimental adaptation because it combines:

- obligate sexual reproduction;
- high standing genetic diversity;
- rapid linkage-disequilibrium decay;
- short generation time;
- cryopreservation;
- large manageable populations;
- measurable development, reproduction, behaviour, and stress resistance.

The project is designed to distinguish several levels of predictability:

1. prediction of unseen replicate populations;
2. prediction of unseen founder combinations;
3. prediction of unseen environmental schedules;
4. prediction under demographic shifts;
5. prediction across laboratories;
6. prediction of intervention outcomes.

## Technology Stack

- React
- Vite
- Recharts
- Lucide React
- JavaScript
- Responsive CSS

## Project Structure

```text
adaptation-forecasting-observatory/
├── public/
│   └── adaptation-forecasting-overview.png
├── src/
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   ├── simulation.js
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vercel.json
```

## Core Application Modules

### Overview

Provides a concise visual summary of the complete workflow:

1. experimental design;
2. data generation;
3. predictive modelling;
4. blind forecasting;
5. practical applications.

### Experiment Design

Allows users to explore:

- founder structure;
- diversity levels;
- epistatic potential;
- selective environments;
- replication;
- sequencing burden;
- measurement depth.

### Live Simulation

Produces synthetic trajectories for:

- fitness;
- survival;
- reproduction;
- heterozygosity;
- population size;
- extinction risk.

### Blind Forecasting

Compares simulated predictions from multiple model classes against the synthetic observed trajectory.

### Power and Scale

Shows how power and predictive error change with replication, sample size, and effect magnitude.

### Evidence

Links the biological assumptions to peer-reviewed journal literature.

## Interpretation of Outputs

The application is intended to answer questions such as:

- Which founder populations adapt most reliably?
- Which environmental conditions produce predictable trajectories?
- How does population size alter the balance between selection and drift?
- When do founder-by-environment interactions dominate?
- How many independent trajectories are needed before predictive performance stabilises?
- Does early pooled sequencing improve endpoint forecasts?
- How much additional information is gained from phenotyping or multiomics?
- Which predictions remain valid for unseen populations or unseen environments?

## Data Export

The live simulator can export generated trajectories as JSON files.

Each record may include:

- generation;
- relative fitness;
- survival probability;
- reproductive output;
- developmental timing;
- heterozygosity;
- census size;
- extinction risk.

## Reproducibility

The simulator uses explicit parameters and deterministic random seeds. Reusing the same parameter set and seed reproduces the same synthetic trajectory.

For research use, record:

- software version;
- commit hash;
- random seed;
- founder configuration;
- environment configuration;
- effective population size;
- generation interval;
- experiment duration.

## Limitations

The current simulator is a transparent design and forecasting prototype. It does not yet reproduce the full biological complexity of:

- chromosome-scale linkage;
- realistic recombination maps;
- sex-specific selection;
- maternal effects;
- microbiome coadaptation;
- explicit mutation classes;
- structural-variant dynamics;
- detailed genotype-to-phenotype maps;
- individual-based mating;
- full transcriptomic or epigenomic regulatory networks.

These features can be added in future versions.

## Future Development

Potential extensions include:

- haplotype-aware forward simulation;
- experimentally measured recombination maps;
- Bayesian uncertainty intervals;
- dynamic environmental schedules;
- host-microbiome coadaptation;
- pathogen coadaptation;
- adaptation rescue modules;
- genome-wide association and selection scans;
- causal graph modelling;
- neural state-space models;
- multimodal genomic and transcriptomic encoders;
- experiment registration and locked blind predictions;
- cross-laboratory benchmarking;
- automated report generation.

## Selected Peer-Reviewed References

Cutter AD, Baird SE, Charlesworth D. High nucleotide polymorphism and rapid decay of linkage disequilibrium in wild populations of *Caenorhabditis remanei*. *Genetics*. 2006;174:901–913.  
https://doi.org/10.1534/genetics.106.061879

Reynolds RM, Phillips PC. Natural variation for lifespan and stress response in the nematode *Caenorhabditis remanei*. *PLoS One*. 2013;8:e58212.  
https://doi.org/10.1371/journal.pone.0058212

Sikkink KL, Reynolds RM, Ituarte CM, Cresko WA, Phillips PC. Rapid evolution of phenotypic plasticity and shifting thresholds of genetic assimilation in the nematode *Caenorhabditis remanei*. *G3*. 2014;4:1103–1112.  
https://doi.org/10.1534/g3.114.010553

Baldwin-Brown JG, Long AD, Thornton KR. The power to detect quantitative trait loci using resequenced, experimentally evolved populations of diploid, sexual organisms. *Molecular Biology and Evolution*. 2014;31:1040–1055.  
https://doi.org/10.1093/molbev/msu048

Noble LM, Chelo I, Guzella T, et al. Polygenicity and epistasis underlie fitness-proximal traits in the *Caenorhabditis elegans* Multiparental Experimental Evolution panel. *Genetics*. 2017;207:1663–1685.  
https://doi.org/10.1534/genetics.117.300406

Teotónio H, Estes S, Phillips PC, Baer CF. Experimental evolution with *Caenorhabditis* nematodes. *Genetics*. 2017;206:691–716.  
https://doi.org/10.1534/genetics.115.186288

Swierczek NA, Giles AC, Rankin CH, Kerr RA. High-throughput behavioral analysis in *Caenorhabditis elegans*. *Nature Methods*. 2011;8:592–598.  
https://doi.org/10.1038/nmeth.1625

Javer A, Currie M, Lee CW, et al. An open-source platform for analyzing and sharing worm-behavior data. *Nature Methods*. 2018;15:645–646.  
https://doi.org/10.1038/s41592-018-0112-1

## Citation

When using this repository, cite the repository URL and the relevant version or commit hash.

```text
Petalcorin, M. I. R. Adaptation Forecasting Observatory.
GitHub repository:
https://github.com/mpetalcorin/adaptation-forecasting-observatory
```

## Author

**Mark I.R. Petalcorin**

Molecular biology, biochemistry, genome stability, bioenergetics, computational biology, machine learning, and scientific software development.

## License

MIT License


