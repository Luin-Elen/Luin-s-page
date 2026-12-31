const $=id=>document.getElementById(id);
function choose(on){
 const [x,y,v]=on?[23.58,17.53,'−0.9158，−0.4017']:[26.23,11.68,'−0.9063，−0.4226'];
 $('arrow').setAttribute('d',`M280 130L${x} ${y}`);$('tip').setAttribute('cx',x);$('tip').setAttribute('cy',y);
 $('vector').textContent=`方向向量（${v}）`;
 $('on').setAttribute('aria-pressed',on);$('off').setAttribute('aria-pressed',!on);
}
$('off').onclick=()=>choose(false);$('on').onclick=()=>choose(true);
const groups=[['精读笔记 · 决策与学习',[
['Metareasoning for Planning Under Uncertainty','不确定环境下规划的元推理','Lin et al. · 2015','1505.00399'],
['Near-Minimax-Optimal Risk-Sensitive Reinforcement Learning with CVaR','基于条件风险价值的近极小极大最优风险敏感强化学习','Wang et al. · 2023','https://proceedings.mlr.press/v202/wang23m.html'],
['Hierarchical Reinforcement Learning: A Survey and Open Research Challenges','分层强化学习综述与开放研究问题','Hutsebaut-Buysse et al. · 2022','https://doi.org/10.3390/make4010009'],
['Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model','通过学习得到的模型进行规划：MuZero','Schrittwieser et al. · 2020','1911.08265'],
['Concrete Problems in AI Safety','人工智能安全中的具体问题','Amodei et al. · 2016','1606.06565'],
['Entropic Risk Measure in Policy Search','策略搜索中的熵风险度量','Nass et al. · 2019','1906.09090'],
['Stochastic Variance-Reduced Policy Gradient','随机方差缩减策略梯度','Papini et al. · 2018','https://proceedings.mlr.press/v80/papini18a.html'],
['Monte Carlo Tree Search: A Review of Recent Modifications and Applications','蒙特卡洛树搜索的近期改进与应用综述','Świechowski et al. · 2023','https://doi.org/10.1007/s10462-022-10228-y']]],
['专题选读 · 解释、规律与迁移',[
['A Theory of Diagnosis from First Principles','从第一性原理出发的诊断理论','Reiter · 1987','https://doi.org/10.1016/0004-3702(87)90062-2'],
['Causal Structure-Based Root Cause Analysis of Outliers','根据因果结构分析异常的根源','Budhathoki et al. · 2022','https://proceedings.mlr.press/v162/budhathoki22a.html'],
['Bayesian Online Changepoint Detection','贝叶斯在线变化点检测','Adams & MacKay · 2007','0710.3742'],
['Discovering Governing Equations from Data by Sparse Identification of Nonlinear Dynamical Systems','从数据中发现控制方程：非线性动力系统的稀疏辨识','Brunton et al. · 2016','https://doi.org/10.1073/pnas.1517384113'],
['Sparse Identification of Nonlinear Dynamics with Control (SINDYc)','带控制输入的非线性动力学稀疏辨识','Brunton et al. · 2016','1605.06682'],
['Schema Networks: Zero-shot Transfer with a Generative Causal Model of Intuitive Physics','用直觉物理的生成式因果模型实现零样本迁移','Kansky et al. · 2017','https://proceedings.mlr.press/v70/kansky17a.html'],
['Relational Inductive Biases, Deep Learning, and Graph Networks','关系归纳偏置、深度学习与图网络','Battaglia et al. · 2018','1806.01261'],
['DreamCoder: Growing Generalizable, Interpretable Knowledge with Wake-Sleep Bayesian Program Learning','以醒睡式贝叶斯程序学习积累可泛化、可解释的知识','Ellis et al. · 2021','2006.08381']]],
['专题选读 · 分层、元推理与多智能体',[
['Between MDPs and Semi-MDPs: A Framework for Temporal Abstraction in Reinforcement Learning','强化学习中时间抽象的框架','Sutton et al. · 1999','https://doi.org/10.1016/S0004-3702(99)00052-1'],
['FeUdal Networks for Hierarchical Reinforcement Learning','用于分层强化学习的封建网络','Vezhnevets et al. · 2017','https://proceedings.mlr.press/v70/vezhnevets17a.html'],
['Selecting Computations: Theory and Applications','如何选择值得执行的计算','Hay et al. · 2012','1207.5879'],
['Machine Theory of Mind','机器心智理论','Rabinowitz et al. · 2018','https://proceedings.mlr.press/v80/rabinowitz18a.html'],
['Deep Reinforcement Learning from Human Preferences','从人类偏好中进行深度强化学习','Christiano et al. · 2017','1706.03741'],
['On the Utility of Learning about Humans for Human-AI Coordination','学习人类行为对人机协作的价值','Carroll et al. · 2019','1910.05789'],
['“Other-Play” for Zero-Shot Coordination','通过与不同伙伴对局实现零样本协作','Hu et al. · 2020','https://proceedings.mlr.press/v119/hu20a.html'],
['Collaborating with Humans without Human Data','不使用人类数据的人机协作','Strouse et al. · 2021','2110.08176'],
['SMACv2: An Improved Benchmark for Cooperative Multi-Agent Reinforcement Learning','协作式多智能体强化学习的改进基准','Ellis et al. · 2023','2212.07489'],
['ZSC-Eval: An Evaluation Toolkit and Benchmark for Multi-agent Zero-shot Coordination','多智能体零样本协作评估工具与基准','Wang et al. · 2023 预印本','2310.05208']]]];
for(const [name,items] of groups){const box=document.createElement('details');box.open=name.startsWith('精读');const heading=document.createElement('summary');heading.textContent=name+'　'+items.length+' 篇';box.append(heading);const ol=document.createElement('ol');for(const [title,cn,author,url] of items){const li=document.createElement('li'),a=document.createElement('a'),span=document.createElement('span');a.href=url.startsWith('https:')?url:'https://arxiv.org/abs/'+url;a.textContent=title;a.target='_blank';a.rel='noopener noreferrer';span.textContent=cn+'　/　'+author;li.append(a,span);ol.append(li)}box.append(ol);$('list').append(box)}
