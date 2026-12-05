import { useState } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Breadcrumb from "./Breadcrumb";
import { copy } from "../data/copy";
import publicationAbstracts from "../data/publicationAbstracts.json";

const publications = [
  {
    id: 1,
    title: {
      en: "A Special-Function-Parameterized Heuristic Reduced-Order Model for Thermochemical Conversion Systems",
      fa: "مدل مرتبه‌کاستهٔ اکتشافی با پارامتری‌سازی توابع خاص برای سیستم‌های تبدیل ترموشیمیایی"
    },
    description: {
      en: "An exploratory framework validated empirically on biomass gasification: AGM-computed elliptic integrals as deterministic parameterizations of a learned reduced model, with an explicit what-is-and-is-not-claimed scope statement. Revised edition, 2026.",
      fa: "چارچوبی اکتشافی با اعتبارسنجی تجربی بر گازی‌سازی زیست‌توده: انتگرال‌های بیضوی محاسبه‌شده با AGM به‌مثابه پارامتری‌سازی قطعی یک مدل کاستهٔ آموخته، همراه با بیانیهٔ صریح دامنهٔ ادعا. ویراست بازنگری‌شده، ۲۰۲۶."
    },
    size: "481 KB · 53 pp",
    year: 2026
  },
  {
    id: 2,
    title: {
      en: "Benefit Distribution in Climate Investment: Allocation Architecture and a Techno-Economic Assessment of Distributed Biomass-to-Hydrogen Pathways",
      fa: "توزیع منافع در سرمایه‌گذاری اقلیمی: معماری تخصیص و ارزیابی فنی-اقتصادی مسیرهای توزیع‌شدهٔ زیست‌توده به هیدروژن"
    },
    description: {
      en: "Institutional economics, policy architecture, and techno-economic modeling integrated: how the design of climate investment structures shapes the distribution of their benefits — with a comparative assessment of modular gasification clusters and explicit epistemic labeling of the evidence. Revised edition, July 2026.",
      fa: "تلفیق اقتصاد نهادی، معماری سیاست و مدل‌سازی فنی-اقتصادی: چگونه طراحی ساختارهای سرمایه‌گذاری اقلیمی توزیع منافع آن‌ها را شکل می‌دهد — همراه با ارزیابی مقایسه‌ای خوشه‌های گازی‌سازی ماژولار و برچسب‌گذاری صریح معرفتی شواهد. ویراست بازنگری‌شده، ژوئیهٔ ۲۰۲۶."
    },
    size: "1.9 MB · 53 pp",
    year: 2026
  },
  {
    id: 3,
    title: {
      en: "Constitutional Geometry of Adaptive Systems",
      fa: "هندسهٔ قانون اساسیِ سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Admissibility, State, Evidence, and Governed Transformation",
      fa: "نظریه‌ای صوری دربارهٔ پذیرش‌پذیری، حالت، شواهد و دگرگونیِ تحت حاکمیت"
    }
  },
  {
    id: 4,
    title: {
      en: "From State Space to Decision Space",
      fa: "از فضای حالت تا فضای تصمیم"
    },
    subtitle: {
      en: "A General Formal Theory of Geometry-Native Computation Under Constraints and Finite Resources",
      fa: "نظریه‌ای صوری و عام برای محاسباتِ هندسه‌محور با وجود قیود و منابع محدود"
    },
  },
  {
    id: 5,
    title: {
      en: "The Calculus of Sufficient Distinction",
      fa: "حسابِ تمایزِ بسنده"
    },
    subtitle: {
      en: "Necessary and Sufficient Conditions for Identifiability, Admissibility, and Task-Relative Resolution",
      fa: "شرط‌های لازم و کافی برای شناسایی‌پذیری، پذیرش‌پذیری و تفکیک‌پذیری متناسب با وظیفه"
    }
  },
  {
    id: 6,
    title: {
      en: "Proof-Carrying Optimization",
      fa: "بهینه‌سازیِ همراه با اثبات"
    },
    subtitle: {
      en: "A Formal Theory of Joint Optimization, Verification, Certification, and Stopping Under Finite Resources",
      fa: "نظریه‌ای صوری برای بهینه‌سازی، راستی‌آزمایی، گواهی‌سازی و توقفِ مشترک با منابع محدود"
    }
  },
  {
    id: 7,
    title: {
      en: "Decomposition Without Loss",
      fa: "تجزیه بدون اتلاف"
    },
    subtitle: {
      en: "Characterization Theorems for Exact Local Decomposition, Interface Invariants, and Global Decomposition",
      fa: "قضیه‌های مشخصه‌سازی برای تجزیهٔ موضعیِ دقیق، ناورداهای رابط و تجزیهٔ سراسری"
    }
  },
  {
    id: 8,
    title: {
      en: "Jacobian-Metric-Energy Geometry",
      fa: "هندسهٔ ژاکوبی، متریک و انرژی"
    },
    subtitle: {
      en: "A Differential Theory of Sensitivity, Transformation Cost, Invariants, and Constrained Evolution",
      fa: "نظریه‌ای دیفرانسیلی دربارهٔ حساسیت، هزینهٔ دگرگونی، ناورداها و تحولِ مقید"
    },
  },
  {
    id: 9,
    title: {
      en: "Thermodynamic Length as Transformational Geometry",
      fa: "طول ترمودینامیکی به‌مثابهٔ هندسهٔ دگرگونی"
    },
    subtitle: {
      en: "A Formal Theory of Metric Cost, Geodesic Structure, and Optimal Transformation Paths",
      fa: "نظریه‌ای صوری دربارهٔ هزینهٔ متریک، ساختار ژئودزیک و مسیرهای بهینهٔ دگرگونی"
    }
  },
  {
    id: 10,
    title: {
      en: "Temporal Closure as a Coordination Invariant",
      fa: "بستار زمانی به‌مثابهٔ ناوردای هماهنگی"
    },
    subtitle: {
      en: "A Formal Theory of Validity, Synchronization, Freshness, and Causal Consistency in Time-Indexed Systems",
      fa: "نظریه‌ای صوری دربارهٔ اعتبار، هم‌زمان‌سازی، تازگی و سازگاری علّی در سامانه‌های زمان‌مند"
    }
  },
  {
    id: 11,
    title: {
      en: "The Geometry of Receptors",
      fa: "هندسهٔ گیرنده‌ها"
    },
    subtitle: {
      en: "A Formal Theory of Resolution, Distinguishability, Information Capacity, and State-Space Embedding",
      fa: "نظریه‌ای صوری دربارهٔ تفکیک‌پذیری، تمایزپذیری، ظرفیت اطلاعاتی و جاسازی در فضای حالت"
    }
  },
  {
    id: 12,
    title: {
      en: "Identity Before Inference",
      fa: "هویت پیش از استنتاج"
    },
    subtitle: {
      en: "An Impossibility and Characterization Theory of Recognition Under Observational Ambiguity",
      fa: "نظریه‌ای دربارهٔ ناممکنی و مشخصه‌سازیِ بازشناسی در شرایط ابهام مشاهده‌ای"
    }
  },
  {
    id: 13,
    title: {
      en: "Admissibility Before Probability",
      fa: "پذیرش‌پذیری پیش از احتمال"
    },
    subtitle: {
      en: "A Formal Theory of Constrained Hypothesis Spaces, Inference, and Decision",
      fa: "نظریه‌ای صوری دربارهٔ فضاهای فرضیهٔ مقید، استنتاج و تصمیم"
    }
  },
  {
    id: 14,
    title: {
      en: "The Choreography of Computational Change",
      fa: "هم‌آراییِ دگرگونی محاسباتی"
    },
    subtitle: {
      en: "A Formal Theory of Typed, Timed, Reversible, and Constitutionally Valid State Transitions",
      fa: "نظریه‌ای صوری دربارهٔ گذارهای حالتِ نوع‌مند، زمان‌مند، بازگشت‌پذیر و معتبر از نظر قانون اساسی"
    }
  },
  {
    id: 15,
    title: {
      en: "Invariant-Driven Computational Dynamics",
      fa: "دینامیک محاسباتیِ هدایت‌شده با ناورداها"
    },
    subtitle: {
      en: "A Formal Theory of Event-Native Computation, Collective State, Geometric Invariants, and Closure",
      fa: "نظریه‌ای صوری دربارهٔ محاسباتِ رویدادبنیاد، حالت جمعی، ناورداهای هندسی و بستار"
    }
  },
  {
    id: 16,
    title: {
      en: "Nullification as a Primitive of System Evolution",
      fa: "ابطال به‌مثابهٔ بنیادی برای تحول سامانه"
    },
    subtitle: {
      en: "A Formal Theory of Absence, Perturbation Propagation, Structural Reorganization, and Invariant Change",
      fa: "نظریه‌ای صوری دربارهٔ غیاب، انتشار اغتشاش، بازسازمان‌دهی ساختاری و تغییر ناوردا"
    }
  },
  {
    id: 17,
    title: {
      en: "A General Theory of Adaptive Repair",
      fa: "نظریه‌ای عام دربارهٔ ترمیم تطبیقی"
    },
    subtitle: {
      en: "Characterization of Admissible Reconstruction, Identity Preservation, Sufficiency, and Valid Successor States",
      fa: "مشخصه‌سازیِ بازسازیِ پذیرفتنی، حفظ هویت، بسندگی و حالت‌های جانشینِ معتبر"
    }
  },
  {
    id: 18,
    title: {
      en: "The Geometry of Evidence",
      fa: "هندسهٔ شواهد"
    },
    subtitle: {
      en: "A Formal Theory of Provenance, Authority, Uncertainty, Distinguishability, and Justified Inference",
      fa: "نظریه‌ای صوری دربارهٔ خاستگاه، مرجعیت، عدم‌قطعیت، تمایزپذیری و استنتاجِ موجه"
    }
  },
  {
    id: 19,
    title: {
      en: "Finite-Budget Intelligence",
      fa: "هوشمندی با بودجهٔ محدود"
    },
    subtitle: {
      en: "A Formal Theory of Joint Allocation Across Representation, Search, Computation, Verification, Proof, and Stopping",
      fa: "نظریه‌ای صوری برای تخصیص مشترک منابع میان بازنمایی، جست‌وجو، محاسبه، راستی‌آزمایی، اثبات و توقف"
    }
  },
  {
    id: 20,
    title: {
      en: "From Observation to Constitutional Action",
      fa: "از مشاهده تا کنشِ قانون‌مند"
    },
    subtitle: {
      en: "A Formal Theory of Evidence-Constrained State Reconstruction and Governed Transformation",
      fa: "نظریه‌ای صوری دربارهٔ بازسازی حالتِ مقید به شواهد و دگرگونیِ تحت حاکمیت"
    }
  },
  {
    id: 21,
    title: {
      en: "The Calculus of Governed Transformation",
      fa: "حسابِ دگرگونیِ تحت حاکمیت"
    },
    subtitle: {
      en: "A Unified Formalism for Differential Change, Discrete Transitions, Topological Reorganization, and Valid Successor States",
      fa: "صوری‌سازیِ یکپارچه برای تغییر دیفرانسیلی، گذارهای گسسته، بازسازمان‌دهی توپولوژیک و حالت‌های جانشینِ معتبر"
    }
  },
  {
    id: 22,
    title: {
      en: "Adaptive Systems: A Complete Theory",
      fa: "سامانه‌های تطبیقی: نظریه‌ای کامل"
    },
    subtitle: {
      en: "Governed State-Transition, Interface Closure, and the Non-Equivalence of Constitutional Computation",
      fa: "گذار حالتِ تحت حاکمیت، بستار رابط و ناهم‌ارزیِ محاسبات قانون‌مند"
    },
  },
  {
    id: 23,
    title: {
      en: "The Learning Dynamics of Adaptive Systems",
      fa: "دینامیک یادگیریِ سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Structure Acquisition, Credit Assignment, and Constitutional Plasticity",
      fa: "نظریه‌ای صوری دربارهٔ کسب ساختار، تخصیص اعتبار و انعطاف‌پذیریِ قانون‌مند"
    }
  },
  {
    id: 24,
    title: {
      en: "Causal Inference in Adaptive Systems",
      fa: "استنتاج علّی در سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Intervention, Counterfactual, and Structural Discovery Under Constitutional Constraints",
      fa: "نظریه‌ای صوری دربارهٔ مداخله، خلاف‌واقع و کشف ساختار تحت قیود قانون‌مند"
    }
  },
  {
    id: 25,
    title: {
      en: "Information-Theoretic Limits of Adaptive Computation",
      fa: "کران‌های نظریهٔ اطلاعاتیِ محاسبات تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Entropy Bounds, Rate-Distortion, and Constitutional Capacity",
      fa: "نظریه‌ای صوری دربارهٔ کران‌های آنتروپی، نرخ-اعوجاج و ظرفیتِ قانون‌مند"
    }
  },
  {
    id: 26,
    title: {
      en: "Consensus and Coordination in Distributed Adaptive Systems",
      fa: "اجماع و هماهنگی در سامانه‌های تطبیقیِ توزیع‌شده"
    },
    subtitle: {
      en: "A Formal Theory of Agreement, Byzantine Faults, and Constitutional Synchronization",
      fa: "نظریه‌ای صوری دربارهٔ توافق، خطاهای بیزانسی و هم‌زمان‌سازیِ قانون‌مند"
    }
  },
  {
    id: 27,
    title: {
      en: "Scaling Laws and Finite-Size Effects in Adaptive Systems",
      fa: "قوانین مقیاس‌پذیری و اثرهای اندازهٔ محدود در سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Asymptotic Behavior, Critical Size, and Constitutional Scaling",
      fa: "نظریه‌ای صوری دربارهٔ رفتار مجانبی، اندازهٔ بحرانی و مقیاس‌پذیریِ قانون‌مند"
    }
  },
  {
    id: 28,
    title: {
      en: "Symmetry, Invariance, and Symmetry Breaking in Adaptive Systems",
      fa: "تقارن، ناوردایی و شکست تقارن در سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Group Actions, Orbits, and Constitutional Symmetry",
      fa: "نظریه‌ای صوری دربارهٔ کنش‌های گروهی، مدارها و تقارنِ قانون‌مند"
    }
  },
  {
    id: 29,
    title: {
      en: "Renormalization and Multi-Scale Adaptive Systems",
      fa: "بهنجارش و سامانه‌های تطبیقیِ چندمقیاسی"
    },
    subtitle: {
      en: "A Formal Theory of Coarse-Graining, Fixed Points, and Constitutional Universality",
      fa: "نظریه‌ای صوری دربارهٔ درشت‌دانه‌سازی، نقاط ثابت و جهان‌شمولیِ قانون‌مند"
    }
  },
  {
    id: 30,
    title: {
      en: "Stochastic Adaptive Systems",
      fa: "سامانه‌های تطبیقیِ تصادفی"
    },
    subtitle: {
      en: "A Formal Theory of Noise, Fluctuation, and Constitutional Stability",
      fa: "نظریه‌ای صوری دربارهٔ نویز، نوسان و پایداریِ قانون‌مند"
    }
  },
  {
    id: 31,
    title: {
      en: "Fault-Tolerant Adaptive Systems",
      fa: "سامانه‌های تطبیقیِ مقاوم در برابر خطا"
    },
    subtitle: {
      en: "A Formal Theory of Error Models, Redundancy, and Constitutional Recoverability",
      fa: "نظریه‌ای صوری دربارهٔ مدل‌های خطا، افزونگی و بازیابی‌پذیریِ قانون‌مند"
    }
  },
  {
    id: 32,
    title: {
      en: "Robust Fault-Tolerant Policies in Reinforcement Learning",
      fa: "سیاست‌های مقاوم و خطاپذیر در یادگیری تقویتی"
    },
    subtitle: {
      en: "A Formal Theory of Policy Redundancy, Adversarial Fault Tolerance, and the Hand-in-Hand Nature of Adaptivity and Robustness",
      fa: "نظریه‌ای صوری دربارهٔ افزونگی سیاست، تحمل خطای خصمانه و پیوند ناگسستنیِ تطبیق‌پذیری و استواری"
    },
  },
  {
    id: 33,
    title: {
      en: "Adversarial Robustness and Security in Adaptive Systems",
      fa: "استواری در برابر خصم و امنیت در سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Perturbation, Information Leakage, and Constitutional Integrity",
      fa: "نظریه‌ای صوری دربارهٔ اغتشاش، نشت اطلاعات و یکپارچگیِ قانون‌مند"
    }
  },
  {
    id: 34,
    title: {
      en: "The Thermodynamics of Adaptive Computation",
      fa: "ترمودینامیکِ محاسبات تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Landauer Bounds, Entropy Cost, and Constitutional Reversibility",
      fa: "نظریه‌ای صوری دربارهٔ کران‌های لانداور، هزینهٔ آنتروپی و بازگشت‌پذیریِ قانون‌مند"
    }
  },
  {
    id: 35,
    title: {
      en: "Generalization and Sample Complexity in Adaptive Systems",
      fa: "تعمیم‌پذیری و پیچیدگی نمونه در سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Learning Bounds, Empirical Risk, and Constitutional Regularization",
      fa: "نظریه‌ای صوری دربارهٔ کران‌های یادگیری، ریسک تجربی و منظم‌سازیِ قانون‌مند"
    }
  },
  {
    id: 36,
    title: {
      en: "Meta-Adaptation and Learning to Learn",
      fa: "فرا‌تطبیق و یادگیریِ یادگرفتن"
    },
    subtitle: {
      en: "A Formal Theory of Higher-Order Plasticity, Constitutional Meta-Structure, and Adaptive Adaptation",
      fa: "نظریه‌ای صوری دربارهٔ انعطاف‌پذیری مرتبه‌بالا، فراساختارِ قانون‌مند و تطبیق‌پذیریِ تطبیقی"
    }
  },
  {
    id: 37,
    title: {
      en: "Open-Ended Evolution and Novelty Generation",
      fa: "تکاملِ بی‌انتها و تولید نوآوری"
    },
    subtitle: {
      en: "A Formal Theory of Unbounded Adaptation, Structural Innovation, and Constitutional Openness",
      fa: "نظریه‌ای صوری دربارهٔ تطبیق‌پذیریِ بی‌کران، نوآوری ساختاری و گشودگیِ قانون‌مند"
    }
  },
  {
    id: 38,
    title: {
      en: "Multi-Agent Adaptive Systems",
      fa: "سامانه‌های تطبیقی چندعاملی"
    },
    subtitle: {
      en: "A Formal Theory of Interaction, Equilibrium, and Constitutional Coordination",
      fa: "نظریه‌ای صوری دربارهٔ تعامل، تعادل و هماهنگیِ قانون‌مند"
    },
  },
  {
    id: 39,
    title: {
      en: "Criticality and Phase Transitions in Adaptive Systems",
      fa: "بحرانی‌شدن و گذارهای فازی در سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Order Parameters, Susceptibility, and Constitutional Criticality",
      fa: "نظریه‌ای صوری دربارهٔ پارامترهای نظم، پاسخ‌پذیری و بحرانی‌شدنِ قانون‌مند"
    }
  },
  {
    id: 40,
    title: {
      en: "Network Topology and Adaptive Capacity",
      fa: "توپولوژی شبکه و ظرفیت تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Connectivity, Robustness, and Constitutional Information Flow",
      fa: "نظریه‌ای صوری دربارهٔ اتصال‌پذیری، استواری و جریان اطلاعاتِ قانون‌مند"
    }
  },
  {
    id: 41,
    title: {
      en: "The Belief Complex",
      fa: "مجموعهٔ باور"
    },
    subtitle: {
      en: "A Unified Theory of Adaptive Systems Under Partial Observation",
      fa: "نظریه‌ای یکپارچه دربارهٔ سامانه‌های تطبیقی تحت مشاهدهٔ جزئی"
    }
  },
  {
    id: 42,
    title: {
      en: "Temporal Logics for Adaptive Systems",
      fa: "منطق‌های زمانی برای سامانه‌های تطبیقی"
    },
    subtitle: {
      en: "A Formal Theory of Specification, Model Checking, and Constitutional Verification",
      fa: "نظریه‌ای صوری دربارهٔ مشخصه‌سازی، وارسی مدل و راستی‌آزماییِ قانون‌مند"
    }
  }
];

const localizedText = (value, lang) => {
  if (typeof value === "string") return value;
  return value?.[lang] || value?.en;
};

const publicationPdfFiles = {
  1: "42 manuscripts/Physics_Informed_Special_Function_Framework.pdf",
  2: "42 manuscripts/Climate_Policy_Benefit_Distribution.pdf",
  3: "42 manuscripts/Constitutional Geometry of Adaptive Systems.pdf",
  4: "42 manuscripts/From State Space to Decision Space.pdf",
  5: "42 manuscripts/The Calculus of Sufficient Distinction.pdf",
  6: "42 manuscripts/Proof-Carrying Optimization.pdf",
  7: "42 manuscripts/Decomposition Without Loss.pdf",
  8: "42 manuscripts/Jacobian–Metric–Energy Geometry.pdf",
  9: "42 manuscripts/Thermodynamic Length as Transformational Geometry.pdf",
  10: "42 manuscripts/Temporal Closure as a Coordination Invariant.pdf",
  11: "42 manuscripts/The Geometry of Receptors.pdf",
  12: "42 manuscripts/Identity Before Inference.pdf",
  13: "42 manuscripts/Admissibility Before Probability.pdf",
  14: "42 manuscripts/The Choreography of Computational Change.pdf",
  15: "42 manuscripts/Invariant-Driven Computational Dynamics.pdf",
  16: "42 manuscripts/Nullification as a Primitive of System Evolution.pdf",
  17: "42 manuscripts/A General Theory of Adaptive Repair.pdf",
  18: "42 manuscripts/The Geometry of Evidence.pdf",
  19: "42 manuscripts/Finite-Budget Intelligence.pdf",
  20: "42 manuscripts/From Observation to Constitutional Action.pdf",
  21: "42 manuscripts/The Calculus of Governed Transformation.pdf",
  22: "42 manuscripts/Toward a General Theory of Adaptive Systems.pdf",
  23: "42 manuscripts/The Learning Dynamics of Adaptive Systems.pdf",
  24: "42 manuscripts/Causal Inference in Adaptive Systems.pdf",
  25: "42 manuscripts/Information-Theoretic Limits of Adaptive Computation.pdf",
  26: "42 manuscripts/Consensus and Coordination in Distributed Adaptive Systems.pdf",
  27: "42 manuscripts/Scaling Laws and Finite-Size Effects in Adaptive Systems.pdf",
  28: "42 manuscripts/Symmetry, Invariance, and Symmetry Breaking in Adaptive Systems.pdf",
  29: "42 manuscripts/Renormalization and Multi-Scale Adaptive Systems.pdf",
  30: "42 manuscripts/Stochastic Adaptive Systems.pdf",
  31: "42 manuscripts/Fault-Tolerant Adaptive Systems.pdf",
  32: "42 manuscripts/Robust Fault-Tolerant Policies in Reinforcement Learning.pdf",
  33: "42 manuscripts/Adversarial Robustness and Security in Adaptive Systems.pdf",
  34: "42 manuscripts/The Thermodynamics of Adaptive Computation.pdf",
  35: "42 manuscripts/Generalization and Sample Complexity in Adaptive Systems.pdf",
  36: "42 manuscripts/Meta-Adaptation and Learning to Learn.pdf",
  37: "42 manuscripts/Open-Ended Evolution and Novelty Generation.pdf",
  38: "42 manuscripts/multi agent adaptive systems.pdf",
  39: "42 manuscripts/Criticality and Phase Transitions in Adaptive Systems.pdf",
  40: "42 manuscripts/Network Topology and Adaptive Capacity.pdf",
  41: "42 manuscripts/The Belief Complex.pdf",
  42: "42 manuscripts/Temporal Logics for Adaptive Systems.pdf",
};

const getPublicationPdf = (id) => {
  const relativePath = publicationPdfFiles[id];
  if (!relativePath) {
    throw new Error(`Missing PDF mapping for publication ${id}`);
  }
  const filename = relativePath.split("/").pop();
  const href = `/docs/pdf/${relativePath
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
  return { filename, href };
};

const PublicationAbstract = ({ abstract, lang, isOpen, onOpenChange }) => {
  const collapseLabel = lang === "en" ? "Collapse" : "بستن";
  const expandLabel = lang === "en" ? "Expand" : "گسترش";

  return (
    <details
      open={isOpen}
      className="publication-card__abstract mt-4 border-t border-white/15 pt-3 text-base text-foreground"
    >
      <summary
        className="cursor-pointer font-medium text-primary"
        onClick={(event) => {
          event.preventDefault();
          onOpenChange(!isOpen);
        }}
      >
        {isOpen ? collapseLabel : expandLabel}
      </summary>
      <p className="mt-3 leading-relaxed">{abstract}</p>
    </details>
  );
};

const Publications = () => {
  const { lang } = useLanguage();
  const [expandedAbstracts, setExpandedAbstracts] = useState(
    () => new Set(publications.map((publication) => publication.id))
  );

  const setAbstractOpen = (id, isOpen) => {
    setExpandedAbstracts((current) => {
      const next = new Set(current);
      if (isOpen) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  return (
    <div className="publication-list mx-auto w-[90%] max-w-none space-y-8 py-6">
      <Breadcrumb
        crumbs={[
          { label: copy[lang].breadcrumb.home, to: `/${lang}` },
          { label: lang === "en" ? "Publications" : "منتشرات" },
        ]}
      />
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-display font-bold text-foreground">
            {lang === "en" ? "Publications" : "منتشرات"}
          </h2>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                setExpandedAbstracts(
                  new Set(publications.map((publication) => publication.id))
                )
              }
              className="rounded-lg border border-white/25 px-3 py-2 text-sm font-medium text-foreground"
            >
              {lang === "en" ? "Expand all" : "گسترش همه"}
            </button>
            <button
              type="button"
              onClick={() => setExpandedAbstracts(new Set())}
              className="rounded-lg border border-white/25 px-3 py-2 text-sm font-medium text-foreground"
            >
              {lang === "en" ? "Collapse all" : "بستن همه"}
            </button>
          </div>
        </div>
        <p className="text-muted-foreground mb-8">
          {lang === "en"
            ? "Research papers and publications on physics, mathematics, and policy analysis."
            : "مقالات تحقیقی و منتشرات در زمینه فیزیک، ریاضیات و تجزیه و تحلیل سیاست."
          }
        </p>
      </div>

      <div className="space-y-4">
        {publications.map((pub, index) => {
          const pdf = getPublicationPdf(pub.id);

          return (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="publication-card rounded-xl border border-white/15 p-4 sm:p-6"
            >
              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_15rem]">
                <div className="min-w-0">
                  <h3 className="mb-2 break-words text-xl font-display font-semibold text-foreground">
                    {localizedText(pub.title, lang)}
                  </h3>
                  {(pub.subtitle || pub.description) && (
                    <p className="publication-card__subtitle mb-3 break-words text-base text-foreground">
                      {localizedText(pub.subtitle || pub.description, lang)}
                    </p>
                  )}
                  <PublicationAbstract
                    abstract={publicationAbstracts[pub.id]}
                    lang={lang}
                    isOpen={expandedAbstracts.has(pub.id)}
                    onOpenChange={(isOpen) => setAbstractOpen(pub.id, isOpen)}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  {(pub.year || pub.size) && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      {pub.year && <span className="font-mono">{pub.year}</span>}
                      {pub.year && pub.size && <span>•</span>}
                      {pub.size && <span>{pub.size}</span>}
                    </div>
                  )}
                  <a
                    href={pdf.href}
                    download={pdf.filename}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <Download className="w-4 h-4" />
                    {lang === "en" ? "Download PDF" : "دانلود PDF"}
                  </a>
                  <a
                    href={pdf.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg neu-interactive px-4 py-2 text-sm font-medium transition-all hover:shadow-md"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {lang === "en" ? "View" : "مشاهده"}
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Publications;
