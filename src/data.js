export const founders=[
{name:'Regional A high diversity',diversity:1.00,epistasis:.95,brood:1.00},
{name:'Regional B high diversity',diversity:.95,epistasis:1.00,brood:.96},
{name:'Global mix',diversity:1.10,epistasis:1.15,brood:1.05},
{name:'Low diversity',diversity:.45,epistasis:.65,brood:.83},
{name:'Intermediate diversity',diversity:.72,epistasis:.85,brood:.93},
{name:'Matched-frequency alternate LD',diversity:.90,epistasis:1.20,brood:.98},
{name:'Stress-contrast mix',diversity:1.05,epistasis:1.25,brood:1.02},
{name:'Independent reconstruction',diversity:.92,epistasis:1.00,brood:1.00}];
export const environments=[
{name:'Benign control',severity:.05,volatility:.05,predictability:.95,initialFitness:1.00},
{name:'Constant heat',severity:.62,volatility:.10,predictability:.95,initialFitness:.71},
{name:'Fluctuating heat',severity:.64,volatility:.85,predictability:.55,initialFitness:.68},
{name:'Oxidative stress',severity:.68,volatility:.25,predictability:.85,initialFitness:.65},
{name:'Osmotic stress',severity:.54,volatility:.15,predictability:.90,initialFitness:.74},
{name:'Food restriction',severity:.58,volatility:.40,predictability:.75,initialFitness:.69},
{name:'Hypoxia pulses',severity:.72,volatility:.75,predictability:.60,initialFitness:.62},
{name:'Biotic challenge',severity:.66,volatility:.60,predictability:.55,initialFitness:.66}];
export const refs=[
['Cutter AD, Baird SE, Charlesworth D. Genetics. 2006.','High nucleotide polymorphism and rapid linkage disequilibrium decay in wild C. remanei.','https://doi.org/10.1534/genetics.106.061879'],
['Reynolds RM, Phillips PC. PLoS One. 2013.','Natural variation in lifespan, heat resistance and oxidative-stress response.','https://doi.org/10.1371/journal.pone.0058212'],
['Sikkink KL et al. G3. 2014.','Rapid adaptation of heat-response plasticity and thresholds.','https://doi.org/10.1534/g3.114.010553'],
['Baldwin-Brown JG et al. Mol Biol Evol. 2014.','Replication, founder diversity and population size determine E&R power.','https://doi.org/10.1093/molbev/msu048'],
['Noble LM et al. Genetics. 2017.','Polygenicity and epistasis in multiparental Caenorhabditis populations.','https://doi.org/10.1534/genetics.117.300406'],
['Swierczek NA et al. Nat Methods. 2011.','High-throughput automated Caenorhabditis behaviour analysis.','https://doi.org/10.1038/nmeth.1625']];
export const budget=[['Automated facility and engineering',10],['Founder sequencing and construction',4],['Culture operations and quality control',8],['Pool-seq and genomic analysis',9],['Imaging and behavioural phenotyping',5],['Nested multiomics',4],['Models and blind competitions',4],['External validation',2.5],['Replay and causal validation',1.5],['Data platform, biobank and contingency',2]].map(([component,value])=>({component,value}));
