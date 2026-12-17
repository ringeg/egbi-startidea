const LESSONS_DATA = [
  {
    id: 0,
    image: "../img/powerbi/0.jpeg",
    title: "الغلاف والمقدمة العامة: ملاحظات Power BI الشاملة",
    subtitle: "Power BI Complete Notes: Beginner to Advanced",
    overview: "تمثل هذه الصورة غلاف السلسلة التعليمية الشاملة لبرنامج Power BI من المستوى المبتدئ إلى المتقدم. تهدف السلسلة إلى نقل المتعلم من فهم أساسيات تحليل البيانات وبناء التقارير إلى إتقان النمذجة المتقدمة، دوال DAX، الأمان، وتحسين الأداء.",
    concepts: [
      { title: "المسار التعليمي المتدرج", desc: "تبدأ السلسلة بالأساسيات (المفاهيم والبيئة)، ثم النمذجة وPower Query، ثم DAX والتصور، وتنتهي بالأمان وتحسين الأداء ومشاريع العمل الواقعية." },
      { title: "الربط بين النظرية والتطبيق", desc: "كل لوحة ملاحظات تركز على مفاهيم عملية مستخدمة في سوق العمل مع نصائح للمقابلات وأخطاء شائعة يجب تجنبها." },
      { title: "الجمهور المستهدف", desc: "المبتدئون في تحليل البيانات، المحللون الذين ينتقلون إلى Power BI، والمتقدمون الراغبون في مراجعة سريعة قبل المقابلات." }
    ],
    examples: [
      { title: "مثال توضيحي للرحلة التعليمية", text: "الانتقال من ملف Excel خام (مبيعات) -> تنظيفه -> بناء نموذج نجمي -> كتابة Measure -> إنشاء لوحة معلومات تفاعلية -> تأمينها بـ RLS ونشرها على Power BI Service." }
    ],
    rSection: {
      intro: "في هذه المقدمة، نهيئ بيئة R الخاصة بنا ونقوم بإنشاء هيكل مشروع افتراضي يحاكي خريطة طريق الدروس، مع التحقق من توفر مكتبات تحليل البيانات والتصور.",
      libraries: ["tidyverse", "ggplot2", "plotly"],
      installCode: `install.packages(c("tidyverse", "ggplot2", "plotly"))`,
      rCode: `# 1. التحقق من إصدار R وتحميل المكتبات الأساسية
cat("إصدار R الحالي:", R.version.string, "\\n")

library(tidyverse)

# 2. إنشاء خريطة طريق الدروس كإطار بيانات في R
roadmap <- tibble(
  Stage = c("Beginner", "Intermediate", "Advanced", "Expert"),
  Topics = c(
    "Power BI Basics & Ecosystem",
    "Data Modeling & Power Query",
    "Advanced DAX & Dashboards",
    "Security, Optimization & Deployment"
  ),
  Lessons = c(4, 5, 5, 5)
)

print(roadmap)`,
      explanation: [
        "نستخدم الدالة `cat()` للتحقق من بيئة التشغيل الحالية.",
        "نقوم بتحميل مكتبة `tidyverse` التي توفر `dplyr` و `ggplot2` للتعامل مع البيانات.",
        "ننشئ كائناً من نوع `tibble` يمثل المراحل الأربع في خريطة طريق Power BI المذكورة في الصورة."
      ],
      expectedOutput: "طباعة جدول يحتوي على 4 صفوف تمثل مستويات التعلم (Beginner → Intermediate → Advanced → Expert) وعدد الدروس في كل مرحلة."
    },
    summary: [
      "Power BI أداة متكاملة لتحويل البيانات الخام إلى قرارات عبر سلسلة مترابطة.",
      "المنهج ينتقل تدريجياً من المبتدئ إلى الخبير عبر 4 مراحل رئيسية.",
      "التطبيق العملي بلغة R يعزز فهم المنطق وراء كل خطوة في Power BI."
    ]
  },
  {
    id: 1,
    image: "../img/powerbi/1.jpeg",
    title: "مقدمة إلى Power BI ومفاهيم ذكاء الأعمال (BI)",
    subtitle: "Introduction to Power BI",
    overview: "تشرح هذه اللوحة مفهوم ذكاء الأعمال (Business Intelligence) ودور Microsoft Power BI في تحويل البيانات من مصادر متعددة (جداول، ملفات، سحابة، ويب) إلى تصورات وتحليلات تدعم اتخاذ القرار.",
    concepts: [
      { title: "ما هو BI؟", desc: "عملية جمع البيانات وتحليلها وتحويلها إلى رؤى ذات معنى لدعم قرارات العمل الأفضل." },
      { title: "ما هو Power BI؟", desc: "مجموعة أدوات تحليلات أعمال من مايكروسوفت تساعد على الاتصال بالبيانات وتصورها ومشاركتها عبر المؤسسة." },
      { title: "الميزات الأساسية الخمس", desc: "Connect (الاتصال بمئات المصادر)، Model (بناء نموذج علائقي)، Visualize (تقارير تفاعلية)، Share (مشاركة آمنة)، Refresh (تحديث مجدول)." },
      { title: "التطبيقات الواقعية", desc: "تحليل المبيعات، التقارير المالية (P&L)، سلسلة التوريد، تحليلات الموارد البشرية، وتسويق الحملات." }
    ],
    examples: [
      { title: "مثال تحليلي", text: "لوحة معلومات مبيعات تعرض Total Sales بقيمة $8.45M و Total Profit بقيمة $1.25M مع رسم دائري للفئات ومنحنى زمني للاتجاهات." }
    ],
    rSection: {
      intro: "نحاكي هنا مفهوم تحويل البيانات الخام إلى رؤى (From Data to Decisions) عبر حساب مؤشرات الأداء الرئيسية (KPIs) ورسمها باستخدام ggplot2.",
      libraries: ["dplyr", "ggplot2"],
      installCode: `install.packages(c("dplyr", "ggplot2"))`,
      rCode: `library(dplyr)
library(ggplot2)

# 1. إنشاء بيانات مبيعات افتراضية (تحاكي لوحة Sales Overview)
sales_data <- tibble(
  Month = month.abb[1:6],
  Category = rep(c("Technology", "Furniture", "Office Supplies"), each = 2),
  Sales = c(1500, 1800, 900, 1100, 700, 850),
  Profit = c(320, 410, 180, 210, 140, 175)
)

# 2. حساب مؤشرات الأداء الرئيسية KPIs
total_sales <- sum(sales_data$Sales)
total_profit <- sum(sales_data$Profit)
profit_margin <- round((total_profit / total_sales) * 100, 2)

cat("Total Sales: $", total_sales, "\\n")
cat("Total Profit: $", total_profit, "\\n")
cat("Profit Margin:", profit_margin, "%\\n")

# 3. تصور المبيعات حسب الفئة
ggplot(sales_data, aes(x = Category, y = Sales, fill = Category)) +
  geom_col(show.legend = FALSE) +
  labs(title = "Sales by Category", x = "Category", y = "Sales ($)") +
  theme_minimal()`,
      explanation: [
        "أنشأنا `tibble` يحاكي بيانات المبيعات والأرباح لثلاث فئات رئيسية.",
        "استخدمنا `sum()` لحساب إجمالي المبيعات والأرباح، وهو ما يقابل Measures في Power BI.",
        "استخدمنا `ggplot2` لرسم أعمدة تقارن المبيعات بين الفئات، مطابقاً لبطاقة Visualize."
      ],
      expectedOutput: "طباعة قيم إجمالي المبيعات والأرباح ونسبة هامش الربح، ثم عرض مخطط أعمدة ملون للفئات الثلاث."
    },
    summary: [
      "BI يحول البيانات الخام إلى قرارات مدعومة بالأرقام.",
      "Power BI يجمع بين الاتصال والنمذجة والتصور والمشاركة في منصة واحدة.",
      "يمكن استخدام R كأداة تحليلية مكافئة لحساب KPIs ورسمها."
    ]
  },
  {
    id: 2,
    image: "../img/powerbi/2.jpeg",
    title: "نظام Power BI البيئي (Ecosystem) ومقارنة التراخيص",
    subtitle: "Power BI Ecosystem & Licensing Overview",
    overview: "توضح الصورة المكونات الخمسة لنظام Power BI البيئي وكيفية تكاملها من الإنشاء إلى الاستهلاك، بالإضافة إلى مقارنة شاملة لمستويات الترخيص الأربعة.",
    concepts: [
      { title: "مكونات النظام", desc: "Power BI Desktop (إنشاء وتطوير)، Power BI Service (سحابي للمشاركة والتعاون)، Mobile (عرض أثناء التنقل)، Report Server (محلي On-Premises)، Data Gateway (جسر آمن للمصادر المحلية)." },
      { title: "مستويات الترخيص", desc: "Free (للتعلم والاستخدام الشخصي)، Pro (للأفراد والفرق الصغيرة مع مشاركة وسعة 10GB)، PPU (للمستخدمين المتقدمين حتى 100GB وAI)، Premium Capacity / Microsoft Fabric (سعة مخصصة للمؤسسات الكبيرة)." }
    ],
    examples: [
      { title: "كيف تعمل معاً؟", text: "المطور ينشئ التقرير في Desktop ← ينشره إلى Service ← المستخدم يشاهده على Mobile أو عبر Report Server المحلي عبر Gateway." }
    ],
    rSection: {
      intro: "ننشئ جدول مقارنة للتراخيص في R ونسنّف استخدام المؤسسة بناءً على حجم البيانات وعدد المستخدمين.",
      libraries: ["dplyr", "tidyr"],
      installCode: `install.packages(c("dplyr", "tidyr"))`,
      rCode: `library(dplyr)

# جدول مقارنة التراخيص كما في الصورة
licensing <- tibble(
  Plan = c("Free", "Pro", "Premium Per User (PPU)", "Premium Capacity / Fabric"),
  Dataset_GB = c(1, 10, 100, Inf),
  Sharing = c("Limited", "Full", "Full", "Enterprise-wide"),
  Best_For = c("Learning", "Individuals & Small Teams", "Power Users", "Large Enterprises")
)

print(licensing)

# دالة لاختيار الترخيص الأنسب بناءً على حجم البيانات
recommend_plan <- function(size_gb, team_size) {
  if (size_gb <= 1 && team_size == 1) return("Free")
  if (size_gb <= 10 && team_size <= 20) return("Pro")
  if (size_gb <= 100) return("PPU")
  return("Premium Capacity / Microsoft Fabric")
}

cat("التوصية لحجم 45GB لفريق من 15 شخصاً:", recommend_plan(45, 15), "\\n")
cat("التوصية لمؤسسة كبيرة 500GB:", recommend_plan(500, 200), "\\n")`,
      explanation: [
        "مثلنا جدول التراخيص بـ `tibble` يحتوي على السعة التخزينية ونطاق المشاركة.",
        "كتبنا دالة `recommend_plan()` تطبق منطق الاختيار المذكور في بطاقة Interview Tip."
      ],
      expectedOutput: "طباعة جدول التراخيص الأربعة، ثم طباعة التوصية: PPU للسيناريو الأول و Premium Capacity للسيناريو الثاني."
    },
    summary: [
      "Desktop للإنشاء، Service للمشاركة، Mobile للاستهلاك، Gateway للربط المحلي.",
      "اختيار الترخيص يعتمد على حجم الفريق والبيانات والأمان والأداء.",
      "PPU يقدم ميزات متقدمة وسعة 100GB مقارنة بـ Pro."
    ]
  },
  {
    id: 3,
    image: "../img/powerbi/3.jpeg",
    title: "بنية Power BI وسير العمل من البيانات إلى القرارات",
    subtitle: "Power BI Architecture & Workflow",
    overview: "تعرض الصورة التدفق الكامل من النهاية إلى النهاية (End-to-End Flow) عبر 9 خطوات مترابطة بدءاً من مصادر البيانات وحتى وصولها لمستخدمي الأعمال.",
    concepts: [
      { title: "التدفق التسلسلي", desc: "1. مصادر البيانات ← 2. Power Query (ETL) ← 3. نموذج البيانات ← 4. DAX ← 5. التصورات ← 6. التقارير ← 7. لوحات المعلومات ← 8. Power BI Service ← 9. مستخدمو الأعمال." },
      { title: "الفرق بين Report و Dashboard", desc: "Report يتكون من صفحة أو أكثر لسرد قصة تفاعلية، بينما Dashboard هو صفحة واحدة تجمع أهم المرئيات (Tiles) للمراقبة السريعة." }
    ],
    examples: [
      { title: "قاعدة ذهبية", text: "Data → Model → Calculate → Visualize → Share → Decide" }
    ],
    rSection: {
      intro: "نطبق خط أنابيب (Pipeline) من 9 خطوات بلغة R يحاكي تدفق Power BI من البيانات الخام إلى الملخص النهائي.",
      libraries: ["dplyr", "tidyr"],
      installCode: `install.packages(c("dplyr", "tidyr"))`,
      rCode: `library(dplyr)

# الخطوة 1-2: محاكاة استخراج وتنظيف البيانات (Power Query)
raw_orders <- tibble(
  OrderID = 1:5,
  Customer = c("Ali", "Sara", "Ali", "Nora", NA),
  Amount = c(200, 350, 150, 400, 100),
  Status = c("Completed", "Completed", "Cancelled", "Completed", "Completed")
)

# الخطوة 3-4: النمذجة والحساب (Data Model + DAX)
clean_orders <- raw_orders %>%
  filter(!is.na(Customer), Status == "Completed") %>%
  mutate(Amount_USD = Amount * 1.0)

# الخطوة 5-7: التجميع لإنتاج ملخص لوحة المعلومات
summary_dashboard <- clean_orders %>%
  group_by(Customer) %>%
  summarise(
    Total_Orders = n(),
    Total_Spent = sum(Amount_USD),
    .groups = "drop"
  )

print(summary_dashboard)`,
      explanation: [
        "الخطوات الأولى تحاكي Extract & Transform عبر إزالة القيم الفارغة والطلبات الملغاة.",
        "ثم نحسب إجمالي الإنفاق لكل عميل كمكافئ لـ DAX Measures.",
        "الناتج النهائي يمثل الجدول الجاهز للعرض على مستخدمي الأعمال."
      ],
      expectedOutput: "جدول يحتوي على العملاء (Ali, Sara, Nora) مع عدد الطلبات المكتملة وإجمالي ما أنفقه كل عميل."
    },
    summary: [
      "نجاح تقرير Power BI يعتمد على سلامة كل مرحلة من مراحل التدفق التسع.",
      "Power Query يهيئ البيانات، Data Model يبني العلاقات، DAX يحسب المنطق.",
      "المستخدم النهائي يستهلك النتائج عبر Service وMobile."
    ]
  },
  {
    id: 4,
    image: "../img/powerbi/4.jpeg",
    title: "Power Query (ETL) ومفهوم Query Folding",
    subtitle: "Power Query (ETL) - Extract, Transform, Load",
    overview: "تشرح هذه الصورة محرك إعداد البيانات في Power BI (Power Query) ولغة M، مع التركيز على مراحل ETL الثلاث ومفهوم طي الاستعلامات (Query Folding).",
    concepts: [
      { title: "مراحل ETL الثلاث", desc: "Extract (الاتصال بالمصادر المتعددة)، Transform (التنظيف وإعادة التشكيل في Power Query Editor)، Load (تحميل البيانات إلى Data Model)." },
      { title: "Query Folding (طي الاستعلام)", desc: "قدرة Power Query على إرسال خطوات التحويل إلى مصدر البيانات نفسه بحيث لا يتم سحب إلا البيانات المطلوبة، مما يقلل حجم النقل ويحسن الأداء." }
    ],
    examples: [
      { title: "مثال Query Folding", text: "عند التصفية على سنة 2024، يقوم المصدر بتنفيذ شرط WHERE Year = 2024 ثم يرسل النتائج فقط بدلاً من تحميل الجدول كاملاً." }
    ],
    rSection: {
      intro: "نحاكي مفهوم Query Folding باستخدام الحوسبة الكسولة (Lazy Evaluation) والاستعلام المسبق في R عبر dplyr، ومقارنة الأداء مع تحميل كل البيانات.",
      libraries: ["dplyr", "dbplyr"],
      installCode: `install.packages(c("dplyr", "dbplyr"))`,
      rCode: `library(dplyr)

# محاكاة مصدر بيانات كبير
raw_source <- tibble(
  ID = 1:10000,
  Region = rep(c("North", "South", "East", "West"), 2500),
  Sales = runif(10000, 50, 500)
)

# تطبيق خطوات ETL: الفلترة المبكرة (Early Filtering) واختيار الأعمدة
etl_transformed <- raw_source %>%
  filter(Region == "North", Sales > 300) %>%  # يفضل تنفيذها في المصدر (Folding)
  select(ID, Sales)

cat("عدد الصفوف بعد الفلترة المبكرة:", nrow(etl_transformed), "\\n")`,
      explanation: [
        "الفلترة `filter()` تأتي قبل `select()` وتقوم بتقليل عدد الصفوف من 10000 إلى مجموعة أصغر بكثير.",
        "في قواعد البيانات يدعم `dbplyr` ترجمة هذه الخطوات إلى SQL (Query Folding) لتنفيذها في السيرفر."
      ],
      expectedOutput: "طباعة عدد الصفوف المتبقية التي تنتمي لمنطقة North ومبيعاتها > 300."
    },
    summary: [
      "Power Query هو محرك ETL يعتمد على لغة M.",
      "Query Folding يرسل التحويلات للمصدر ويقلل البيانات المنقولة.",
      "الفلترة المبكرة وإزالة الأعمدة غير الضرورية تحسنان الأداء."
    ]
  },
  {
    id: 5,
    image: "../img/powerbi/5.jpeg",
    title: "التحويلات الشائعة في Power Query (Common Transformations)",
    subtitle: "8 تحويلات أساسية في Power Query",
    overview: "تستعرض هذه اللوحة 8 تحويلات شائعة في Power Query Editor: دمج الجداول، إلحاقها، تدوير الأعمدة، إلغاء التدوير، تقسيم الأعمدة، استبدال القيم، التجميع، وإزالة التكرار.",
    concepts: [
      { title: "Merge vs Append", desc: "Merge يدمج أعمدة من جدولين بناءً على عمود مشترك (Join)، بينما Append يكدّس صفوف جدولين لهما نفس الهيكل." },
      { title: "Pivot vs Unpivot", desc: "Pivot يحول القيم الفريدة في عمود إلى أعمدة جديدة، بينما Unpivot يحول أعمدة متعددة إلى أزواج (Attribute-Value)." },
      { title: "Split & Replace & Group By & Remove Duplicates", desc: "تقسيم العمود بفاصل أو موضع، استبدال قيم محددة، تجميع الصفوف وحساب الإجماليات، وحذف الصفوف المكررة." }
    ],
    examples: [
      { title: "قاعدة ذهبية", text: "Filter early, Aggregate late: صفِّ مبكراً وجمّع متأخراً." }
    ],
    rSection: {
      intro: "نطبق أهم تحويلات Power Query الثمانية باستخدام مكتبات tidyverse (dplyr و tidyr) في R.",
      libraries: ["dplyr", "tidyr"],
      installCode: `install.packages(c("dplyr", "tidyr"))`,
      rCode: `library(dplyr)
library(tidyr)

# 1. دمج (Merge) جدولين
orders <- tibble(OrderID = 1:3, ProductID = c(10, 20, 10), Qty = c(2, 1, 5))
products <- tibble(ProductID = c(10, 20), ProductName = c("Laptop", "Mouse"), Price = c(1000, 25))

merged <- left_join(orders, products, by = "ProductID")

# 2. إلحاق (Append) جدولين بنفس الهيكل
extra_orders <- tibble(OrderID = 4, ProductID = 20, Qty = 3)
appended <- bind_rows(orders, extra_orders)

# 3. تدوير عمود (Pivot wider) وإلغاء التدوير (Unpivot longer)
pivoted <- tibble(
  Product = c("Laptop", "Mouse"),
  Q1 = c(10, 50),
  Q2 = c(15, 60)
) %>% pivot_longer(cols = c(Q1, Q2), names_to = "Quarter", values_to = "Sales")

# 4. تقسيم عمود (Split) واستبدال قيم (Replace)
split_df <- tibble(FullName = c("Ali_Hassan", "Sara_Ahmed")) %>%
  separate(FullName, into = c("FirstName", "LastName"), sep = "_") %>%
  mutate(FirstName = replace(FirstName, FirstName == "Ali", "Ali Updated"))

# 5. التجميع (Group By) وإزالة التكرار (Distinct)
grouped <- merged %>%
  group_by(ProductName) %>%
  summarise(TotalQty = sum(Qty), .groups = "drop")

print(pivoted)
print(split_df)
print(grouped)`,
      explanation: [
        "`left_join` يقابل Merge Queries، و `bind_rows` يقابل Append Queries.",
        "`pivot_longer` يقابل Unpivot Column، و `separate` يقابل Split Column.",
        "`group_by + summarise` يقابل Group By، و `distinct` يقابل Remove Duplicates."
      ],
      expectedOutput: "طباعة 3 جداول: جدول الأرباع بعد إلغاء التدوير، جدول الأسماء بعد التقسيم والاستبدال، وجدول إجمالي الكميات حسب المنتج."
    },
    summary: [
      "Merge للربط الأفقي عبر مفتاح مشترك، Append للتكديس العمودي.",
      "Unpivot أساسي لتحويل البيانات العريضة إلى شكل طويل مناسب للتحليل.",
      "ترتيب الخطوات (تصفية مبكرة، تجميع متأخر) يحسن الأداء."
    ]
  },
  {
    id: 6,
    image: "../img/powerbi/6.jpeg",
    title: "نمذجة البيانات: Star Schema مقابل Snowflake Schema",
    subtitle: "Data Modeling in Power BI",
    overview: "تشرح الصورة أساسيات نمذجة البيانات: الجداول، العلاقات، Cardinality، العلاقات النشطة وغير النشطة، اتجاه التصفية، والمقارنة بين المخطط النجمي (Star) والثلجي (Snowflake).",
    concepts: [
      { title: "أنواع العلاقات (Cardinality)", desc: "One-to-One (1:1)، One-to-Many (1:*) وهي الأفضل، Many-to-Many (*:*) ويُفضل تجنبها." },
      { title: "اتجاه التصفية (Cross Filter Direction)", desc: "Single (→) من جدول واحد للآخر وهو الموصى به، و Both (↔) في الاتجاهين." },
      { title: "Star vs Snowflake", desc: "Star Schema يتكون من جدول حقائق (Fact) وجداول أبعاد (Dimensions) مباشرة (أفضل أداء وبساطة). Snowflake يقسم الأبعاد إلى جداول فرعية متعددة (تطبيع أعلى وسرعة أقل)." }
    ],
    examples: [
      { title: "مخطط نجمي نموذجي", text: "Fact_Sales مرتبط بـ Dim_Products و Dim_Date و Dim_Customers و Dim_Store بعلاقة 1:* واتجاه تصفية أحادي." }
    ],
    rSection: {
      intro: "نبني نموذجاً نجمياً (Star Schema) في R يتكون من جدول حقائق وأبعاد مع اختبار سلامة العلاقات والربط بينها.",
      libraries: ["dplyr"],
      installCode: `install.packages("dplyr")`,
      rCode: `library(dplyr)

# إنشاء جداول الأبعاد (Dimension Tables)
dim_product <- tibble(
  ProductID = c("P1", "P2"),
  ProductName = c("Laptop", "Phone"),
  Category = c("Electronics", "Electronics")
)

dim_date <- tibble(
  DateID = c(202401, 202402),
  Month = c("Jan", "Feb"),
  Year = c(2024, 2024)
)

# إنشاء جدول الحقائق (Fact Table)
fact_sales <- tibble(
  SalesID = 1:4,
  ProductID = c("P1", "P2", "P1", "P2"),
  DateID = c(202401, 202401, 202402, 202402),
  Quantity = c(2, 5, 3, 4),
  SalesAmount = c(2000, 2500, 3000, 2000)
)

# استعلام تحليلي بنمط Star Schema (ربط الحقائق بالأبعاد)
star_report <- fact_sales %>%
  inner_join(dim_product, by = "ProductID") %>%
  inner_join(dim_date, by = "DateID") %>%
  group_by(Month, ProductName) %>%
  summarise(TotalSales = sum(SalesAmount), .groups = "drop")

print(star_report)`,
      explanation: [
        "أنشأنا جدولي أبعاد `dim_product` و `dim_date` بمفاتيح أساسية (PK).",
        "أنشأنا `fact_sales` يحتوي على مفاتيح خارجية (FK) ومقاييس كمية ومبلغ المبيعات.",
        "الربط بـ `inner_join` يحاكي علاقة 1:* مع اتجاه تصفية من الأبعاد إلى الحقائق."
      ],
      expectedOutput: "جدول ملخص شهري يعرض إجمالي المبيعات لكل منتج في كل شهر."
    },
    summary: [
      "Star Schema هو الخيار الموصى به لتحسين الأداء والاستعلامات.",
      "تجنب علاقات Many-to-Many والتصفية الثنائية غير الضرورية.",
      "استخدم مفاتيح بديلة (Surrogate Keys) وأسماء أعمدة واضحة."
    ]
  },
  {
    id: 7,
    image: "../img/powerbi/7.jpeg",
    title: "أساسيات DAX: سياق التصفية والقياسات المحسوبة",
    subtitle: "DAX Fundamentals: Measures, Calculated Columns & Context",
    overview: "تركز هذه اللوحة على التمييز بين Measure والعمود المحسوب، وفهم Filter Context وRow Context وContext Transition، مع مقدمة لوظيفة CALCULATE() الأساسية.",
    concepts: [
      { title: "Measure vs Calculated Column", desc: "Measure يُحسب ديناميكياً حسب السياق ولا يستهلك ذاكرة تخزين، بينما Calculated Column يُحسب صفاً بصف ويخزن في النموذج." },
      { title: "Filter Context (سياق التصفية)", desc: "مجموعة الفلاتر المطبقة من التقارير والشرائح والمرئيات والتي تحدد البيانات المرئية أثناء الحساب." },
      { title: "Row Context (سياق الصف)", desc: "يظهر عند تقييم تعبير صفاً بصف مثل الأعمدة المحسوبة ودوال التكرار (SUMX)." }
    ],
    examples: [
      { title: "مثال Context Transition", text: "دالة CALCULATE() تحول Row Context إلى Filter Context تلقائياً." }
    ],
    rSection: {
      intro: "نوضح الفرق بين Calculated Column (تعديل على مستوى الصف عبر mutate) و Measure (تجميع ديناميكي حسب السياق عبر summarise).",
      libraries: ["dplyr"],
      installCode: `install.packages("dplyr")`,
      rCode: `library(dplyr)

sales <- tibble(
  Product = c("A", "B", "C"),
  Qty = c(10, 20, 5),
  Price = c(100, 50, 200),
  Category = c("Tech", "Tech", "Office")
)

# 1. Calculated Column: يُحسب لكل صف ويخزن
sales_with_col <- sales %>%
  mutate(LineTotal = Qty * Price)

# 2. Measure: يُحسب ديناميكياً حسب سياق التصفية
calc_measure <- function(df) {
  sum(df$Qty * df$Price)
}

cat("إجمالي المبيعات (كل الفئات):", calc_measure(sales_with_col), "\\n")
cat("إجمالي المبيعات (فئة Tech فقط):", calc_measure(filter(sales_with_col, Category == "Tech")), "\\n")`,
      explanation: [
        "`mutate` يقابل Calculated Column لأنه يضيف عموداً لكل صف.",
        "الدالة `calc_measure` تقابل Measure لأنها تعيد الحساب تلقائياً عند تغيير التصفية (Tech فقط)."
      ],
      expectedOutput: "طباعة إجمالي المبيعات الكلي 3000، ثم إجمالي فئة Tech فقط 2000."
    },
    summary: [
      "استخدم Measures بدلاً من Calculated Columns كلما أمكن لتوفير الذاكرة.",
      "CALCULATE() هي مفتاح التحكم في Filter Context.",
      "Row Context و Filter Context مفهومان محوريان في DAX."
    ]
  },
  {
    id: 8,
    image: "../img/powerbi/8.jpeg",
    title: "Advanced DAX: الدوال المتقدمة والذكاء الزمني (Time Intelligence)",
    subtitle: "Advanced DAX Functions & Time Intelligence",
    overview: "تتعمق الصورة في دوال DAX المتقدمة: SUMX, RANKX, ALL, ALLEXCEPT, VALUES, SWITCH, DIVIDE, VAR, RETURN، وتطبيق عملي لحساب نسبة نمو المبيعات مع الذكاء الزمني.",
    concepts: [
      { title: "دوال التكرار والترتيب", desc: "SUMX تكرر التعبير لكل صف ثم تجمع، RANKX ترتب القيم ديناميكياً." },
      { title: "دوال إزالة الفلاتر", desc: "ALL تزيل الفلاتر من جدول أو عمود، ALLEXCEPT تزيل كل الفلاتر ما عدا عموداً محدداً." },
      { title: "VAR و RETURN", desc: "تخزين متغيرات وسيطة لتحسين القراءة والأداء وإعادة استخدام القيم." },
      { title: "Time Intelligence", desc: "SAMEPERIODLASTYEAR, PREVIOUSYEAR, DATESYTD, TOTALYTD, DATESMTD, TOTALMTD للمقارنة الزمنية." }
    ],
    examples: [
      { title: "مثال DAX من الصورة", text: "Total Sales LY % = VAR SalesLY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Date[Date])) RETURN DIVIDE([Total Sales] - SalesLY, SalesLY, 0)" }
    ],
    rSection: {
      intro: "ننفذ مثال Total Sales LY % ودوال التكرار والترتيب وإزالة الفلاتر باستخدام dplyr في R.",
      libraries: ["dplyr", "lubridate"],
      installCode: `install.packages(c("dplyr", "lubridate"))`,
      rCode: `library(dplyr)
library(lubridate)

# بيانات مبيعات سنتين
sales_ts <- tibble(
  Date = as.Date(c("2023-01-15", "2023-02-15", "2024-01-15", "2024-02-15")),
  Product = c("A", "B", "A", "B"),
  Sales = c(400, 300, 500, 420)
) %>% mutate(Year = year(Date), Month = month(Date))

# 1. محاكاة ALL / ALLEXCEPT وحساب النسبة المئوية للمساهمة
sales_share <- sales_ts %>%
  group_by(Product) %>%
  mutate(
    Product_Total = sum(Sales),
    Grand_Total = sum(.data$Sales), # يقابل ALL(Sales)
    Share_Pct = round(Product_Total / Grand_Total * 100, 1)
  ) %>% ungroup()

# 2. محاكاة SAMEPERIODLASTYEAR و DIVIDE الآمن
yoy_calc <- sales_ts %>%
  group_by(Month) %>%
  arrange(Year) %>%
  mutate(
    Prev_Year_Sales = lag(Sales, default = 0),
    YoY_Growth_Pct = ifelse(Prev_Year_Sales > 0,
                            round((Sales - Prev_Year_Sales) / Prev_Year_Sales * 100, 1),
                            0)
  )

print(sales_share)
print(yoy_calc)`,
      explanation: [
        "استخدمنا `lag()` لمقارنة نفس الشهر مع السنة السابقة (يقابل SAMEPERIODLASTYEAR).",
        "استخدمنا `ifelse` لتجنب القسمة على صفر (يقابل DIVIDE الآمن).",
        "حسبنا إجمالي الكل عبر `sum(.data$Sales)` لمقارنته بمجموع المنتج."
      ],
      expectedOutput: "جدولان: الأول يوضح نسبة مساهمة كل منتج، والثاني يوضح نسبة نمو المبيعات السنوية YoY% لكل شهر."
    },
    summary: [
      "VAR و RETURN يجعلان كود DAX أنظف وأسرع.",
      "SUMX و RANKX تعملان في سياق الصف ثم تدمجان مع سياق التصفية.",
      "Time Intelligence تتطلب جدول تاريخ (Date Table) معلم بشكل صحيح."
    ]
  },
  {
    id: 9,
    image: "../img/powerbi/9.jpeg",
    title: "تصور البيانات: دليل اختيار الرسم البياني المناسب (15 مرئياً)",
    subtitle: "Data Visualization in Power BI",
    overview: "تقدم الصورة مرجعاً كاملاً لـ 15 نوعاً من التصورات في Power BI مع حالة الاستخدام المثلى لكل منها والأخطاء الشائعة.",
    concepts: [
      { title: "مقارنة القيم", desc: "Column Chart و Bar Chart للمقارنة بين الفئات (Bar أفضل للأسماء الطويلة)." },
      { title: "الاتجاهات والعلاقات", desc: "Line Chart (اتجاه زمني)، Area Chart (الحجم مع الوقت)، Scatter Plot (الارتباط بين مقياسين)." },
      { title: "الأجزاء والتراكم", desc: "Pie/Donut (مساهمة الأجزاء في الكل لفئات قليلة 5-6 كحد أقصى)، Treemap (هيكلية)، Waterfall (التأثير التراكمي +/-)." },
      { title: "العمليات والمؤشرات", desc: "Funnel (مراحل التحويل)، Gauge و KPI و Cards (التقدم والهدف)، Maps (الموقع الجغرافي)، Matrix (ملخصات متعددة الأبعاد)." }
    ],
    examples: [
      { title: "خطأ شائع", text: "استخدام Pie Chart لأكثر من 6 فئات أو استخدام رسوم ثلاثية الأبعاد 3D بلا داعٍ." }
    ],
    rSection: {
      intro: "ننشئ مجموعة من الرسوم البيانية المناسبة لكل حالة استخدام (Line, Bar, Scatter, Waterfall) باستخدام ggplot2.",
      libraries: ["ggplot2", "dplyr"],
      installCode: `install.packages(c("ggplot2", "dplyr"))`,
      rCode: `library(ggplot2)
library(dplyr)

df <- tibble(
  Month = factor(month.abb[1:6], levels = month.abb[1:6]),
  Sales = c(120, 150, 130, 180, 210, 240),
  Profit = c(30, 40, 35, 50, 60, 75),
  Category = c("A", "A", "B", "B", "C", "C")
)

# 1. Line Chart: اتجاه المبيعات عبر الزمن
p_line <- ggplot(df, aes(x = Month, y = Sales, group = 1)) +
  geom_line(color = "#1d4ed8", linewidth = 1.2) +
  geom_point() +
  labs(title = "Line Chart: Sales Trend Over Time")

# 2. Bar Chart: مقارنة الفئات
p_bar <- ggplot(df, aes(x = Category, y = Profit, fill = Category)) +
  geom_col() +
  labs(title = "Bar Chart: Profit by Category")

# 3. Scatter Plot: العلاقة بين المبيعات والأرباح
p_scatter <- ggplot(df, aes(x = Sales, y = Profit)) +
  geom_point(size = 4, color = "#0f766e") +
  labs(title = "Scatter Plot: Sales vs Profit")

print(p_line)
print(p_bar)
print(p_scatter)`,
      explanation: [
        "رسم Line Chart للمبيعات الشهرية لإظهار الاتجاه الصاعد.",
        "رسم Bar Chart لمقارنة الأرباح بين الفئات.",
        "رسم Scatter Plot لاستكشاف العلاقة الطردية بين المبيعات والأرباح."
      ],
      expectedOutput: "ثلاثة رسوم بيانية: خطي للاتجاه الزمني، أعمدة للفئات، ونقاط متناثرة تظهر ارتباطاً قوياً موجباً."
    },
    summary: [
      "اختر أبسط رسم يوصل الرسالة المطلوبة.",
      "تجنب Pie/Donut لأكثر من 5-6 فئات.",
      "أضف دائماً عناوين وتسميات وتلميحات واضحة."
    ]
  },
  {
    id: 10,
    image: "../img/powerbi/10.jpeg",
    title: "تصميم لوحات المعلومات (Dashboard Design) ومبادئ تجربة المستخدم",
    subtitle: "Dashboard Design in Power BI",
    overview: "تشرح الصورة مبادئ تصميم لوحة معلومات احترافية: مبادئ UX، علم نفس الألوان، التخطيط والمساحات البيضاء، التنقل، Bookmarks، الأزرار، Tooltips، Drillthrough، والتصميم المتجاوب.",
    concepts: [
      { title: "علم نفس الألوان", desc: "الأزرق (الثقة والأعمال)، الأخضر (النمو)، البرتقالي (الطاقة والتنبيه)، الأحمر (الخطر والمشاكل)، الرمادي (الحياد والخلفية)." },
      { title: "التخطيط وقراءة F-Pattern", desc: "ضع KPIs في الأعلى، الرسوم في الوسط، التفاصيل في الأسفل، واتبع مسار (أعلى ← يسار ← يمين ← أسفل)." },
      { title: "المساحات البيضاء والتنقل", desc: "لا تزدحم المرئيات، اجعل التنقل بسيطاً، وأبقِ الصفحات المهمة ضمن 2-3 نقرات." }
    ],
    examples: [
      { title: "هيكل لوحة Sales Overview", text: "صف علوي لـ 4 بطاقات KPI، صف أوسط لـ 3 رسوم (خطي، دائري، خريطة)، وصف سفلي لأفضل المنتجات والملخص." }
    ],
    rSection: {
      intro: "نطبق لوحة ألوان علم النفس وتصميم شبكة بطاقات KPI ورسم تناسبي نظيف في R باستخدام ggplot2.",
      libraries: ["ggplot2", "dplyr"],
      installCode: `install.packages(c("ggplot2", "dplyr"))`,
      rCode: `library(ggplot2)
library(dplyr)

# تطبيق لوحة الألوان النفسية الموصى بها في الصورة
psych_colors <- c(
  "Trust (Blue)" = "#1d4ed8",
  "Growth (Green)" = "#16a34a",
  "Attention (Orange)" = "#d97706",
  "Alert (Red)" = "#dc2626"
)

kpis <- tibble(
  Metric = c("Total Sales", "Total Profit", "Orders", "Customers"),
  Value = c(1.25, 0.235, 12.54, 8.45),
  ColorType = c("Trust (Blue)", "Growth (Green)", "Attention (Orange)", "Alert (Red)")
)

# لوحة KPI نظيفة بأسلوب F-Pattern (العنوان في الأعلى والقيمة بجانبها)
ggplot(kpis, aes(x = reorder(Metric, Value), y = Value, fill = ColorType)) +
  geom_col(width = 0.55, show.legend = FALSE) +
  scale_fill_manual(values = psych_colors) +
  coord_flip() +
  labs(title = "Sales Overview KPIs (UX Color Psychology)", x = NULL, y = "Value") +
  theme_minimal(base_size = 13)`,
      explanation: [
        "طبقنا الألوان الأربعة المذكورة في قسم Color Psychology.",
        "استخدمنا `coord_flip()` لترتيب البطاقات أفقياً لسهولة القراءة.",
        "حافظنا على خلفية بيضاء ومساحات نظيفة بدون عناصر زائدة."
      ],
      expectedOutput: "مخطط شريطي أفقي بألوان دلالية (أزرق، أخضر، برتقالي، أحمر) يمثل مؤشرات الأداء الأربعة."
    },
    summary: [
      "صمم من أجل الجمهور وليس من أجل كثرة البيانات.",
      "استخدم 3-5 ألوان متناسقة مع مساحة بيضاء كافية.",
      "ادعم التنقل بـ Bookmarks وButtons وTooltips وتصميم متجاوب."
    ]
  },
  {
    id: 11,
    image: "../img/powerbi/11.jpeg",
    title: "التصفية والتفاعل: Slicers وDrillthrough وCross-Filtering",
    subtitle: "Filters & User Interaction in Power BI",
    overview: "توضح الصورة آليات تصفية البيانات والتفاعل بين المرئيات: مستويات الفلاتر، Slicers، إجراءات التنقل (Drill Down/Up/Drillthrough)، والفرق بين Cross Filtering وCross Highlighting.",
    concepts: [
      { title: "مستويات الفلاتر الثلاثة", desc: "Visual Filter (لمرئي واحد)، Page Filter (لكل مرئيات الصفحة)، Report Filter (لكل صفحات التقرير)." },
      { title: "Drill Actions", desc: "Drill Down (من المستوى الأعلى للأدق مثل سنة←ربع←شهر)، Drill Up (عكسه)، Drillthrough (الانتقال من صفحة ملخص إلى صفحة تفاصيل)." },
      { title: "Cross Filter vs Highlight", desc: "Cross Filtering يصفّي المرئيات الأخرى، بينما Cross Highlighting يبرز البيانات المرتبطة فقط دون تصفية." }
    ],
    examples: [
      { title: "ترتيب أسبقية الفلاتر", text: "Visual Filter > Page Filter > Report Filter" }
    ],
    rSection: {
      intro: "نحاكي تفاعل Slicer وCross-Filtering وDrilldown باستخدام dplyr وplotly في R.",
      libraries: ["dplyr", "plotly"],
      installCode: `install.packages(c("dplyr", "plotly"))`,
      rCode: `library(dplyr)
library(plotly)

# بيانات متعددة المستويات (سنة -> شهر -> منتج)
sales_hier <- tibble(
  Year = c(2023, 2023, 2024, 2024),
  Quarter = c("Q1", "Q2", "Q1", "Q2"),
  Region = c("North", "South", "North", "South"),
  Sales = c(100, 150, 130, 180)
)

# 1. محاكاة Slicer (تصفية حسب المنطقة)
selected_region <- "North"
filtered_slicer <- sales_hier %>% filter(Region == selected_region)

# 2. محاكاة Drill Down (التنقل من السنة إلى الربع)
drill_down <- filtered_slicer %>%
  group_by(Year, Quarter) %>%
  summarise(Total = sum(Sales), .groups = "drop")

print(drill_down)

# 3. رسم تفاعلي (Cross-Filtering / Highlighting)
p <- plot_ly(filtered_slicer, x = ~Year, y = ~Sales, color = ~Quarter, type = "bar") %>%
  layout(title = "Interactive Slicer View (Region = North)")
p`,
      explanation: [
        "`filter(Region == 'North')` يحاكي اختيار المستخدم في Slicer.",
        "`group_by(Year, Quarter)` يحاكي التنقل الهرمي Drill Down.",
        "مكتبة `plotly` تسمح للمستخدم بالتمرير والتفاعل مع الأعمدة."
      ],
      expectedOutput: "طباعة جدول الأرباع للسنة والربع لمنطقة North، ثم عرض مخطط شريطي تفاعلي."
    },
    summary: [
      "الفلاتر تعمل بترتيب أسبقية Visual > Page > Report.",
      "Drillthrough يتطلب حقلاً مشتركاً للانتقال لصفحة التفاصيل.",
      "استخدم Sync Slicers لتحسين تجربة التنقل بين الصفحات."
    ]
  },
  {
    id: 12,
    image: "../img/powerbi/12.jpeg",
    title: "الأمان في Power BI: RLS وOLS وأدوار مساحة العمل",
    subtitle: "Security in Power BI - Core Concepts",
    overview: "تقدم هذه الصورة الطبقات الأساسية لأمان Power BI: أمان مستوى الصف (RLS)، أمان مستوى الكائن (OLS)، أدوار مساحة العمل (Admin, Member, Contributor, Viewer)، وصلاحيات المشاركة.",
    concepts: [
      { title: "Row-Level Security (RLS)", desc: "تقييد الصفوف المرئية للمستخدم عبر تعبيرات تصفية DAX تُعرّف في نموذج البيانات." },
      { title: "Object-Level Security (OLS)", desc: "إخفاء جداول أو أعمدة أو مقاييس حساسة عن مستخدمين معينين لحماية الحقول الحساسة." },
      { title: "أدوار مساحة العمل", desc: "Admin (تحكم كامل)، Member (إنشاء ومشاركة)، Contributor (إنشاء وتعديل محتوى)، Viewer (عرض فقط)." }
    ],
    examples: [
      { title: "مثال RLS", text: "مندوب مبيعات يرى فقط بيانات منطقته عبر تعبير DAX: [Region] = USERPRINCIPALNAME()" }
    ],
    rSection: {
      intro: "نطبق RLS وOLS في R عبر دالة تصفية ديناميكية تعتمد على هوية المستخدم وصلاحياته.",
      libraries: ["dplyr"],
      installCode: `install.packages("dplyr")`,
      rCode: `library(dplyr)

sales <- tibble(
  Region = c("North", "South", "North", "East"),
  Rep = c("Ali", "Sara", "Omar", "Nora"),
  Sales = c(500, 700, 600, 400),
  Cost = c(300, 400, 350, 250)
)

# تطبيق RLS: كل مندوب يرى صفوفه فقط
get_user_data <- function(username) {
  sales %>% filter(Rep == username)
}

# تطبيق OLS: إخفاء عمود التكلفة Cost عن المستخدمين غير المخولين
get_secure_view <- function(username, can_see_cost = FALSE) {
  df <- get_user_data(username)
  if (!can_see_cost) {
    df <- df %>% select(-Cost)
  }
  return(df)
}

print(get_secure_view("Ali", can_see_cost = FALSE))`,
      explanation: [
        "دالة `get_user_data` تقيد الصفوف بناءً على اسم المستخدم (محاكاة RLS).",
        "عندما تكون `can_see_cost = FALSE` يتم حذف عمود التكلفة من النتيجة (محاكاة OLS)."
      ],
      expectedOutput: "جدول يحتوي فقط على صف Ali (المنطقة North والمبيعات 500) مع إخفاء عمود Cost."
    },
    summary: [
      "RLS يتحكم في الصفوف، و OLS يتحكم في الجداول والأعمدة.",
      "أدوار مساحة العمل تحدد من يملك صلاحية التعديل أو النشر أو العرض.",
      "طبّق أقل صلاحية ممكنة (Least Privilege)."
    ]
  },
  {
    id: 13,
    image: "../img/powerbi/13.jpeg",
    title: "طبقات الأمان السبع ومقارنة تفصيلية بين RLS وOLS",
    subtitle: "Power BI Security Layers & RLS vs OLS",
    overview: "تعرض الصورة مخطط طبقات الأمان السبع في Power BI وتستعرض الخصوصية (Data Privacy)، تسميات الحساسية (Sensitivity Labels)، أمان البوابة (Gateway Security)، وجدول مقارنة بين RLS وOLS.",
    concepts: [
      { title: "طبقات الأمان", desc: "المستخدمون ← التحكم بالوصول (Workspace Roles & Permissions & RLS/OLS) ← البيانات والمحتوى (Datasets/Reports) ← الوصول الآمن." },
      { title: "Data Privacy Levels", desc: "None < Organizational < Private < Confidential لمنع تسرب البيانات عبر Power Query Firewall." },
      { title: "Sensitivity Labels & Gateway Security", desc: "تصنيفات مثل Public, Internal, Confidential, Highly Confidential مع تشفير وتكامل Purview. والبوابة تدعم Windows Auth وKerberos وService Principal." }
    ],
    examples: [
      { title: "الفرق الجوهري RLS vs OLS", text: "RLS يصفّي الصفوف ديناميكياً في DAX، بينما OLS يخفي الكائنات (جداول/أعمدة) كلياً حتى لا يعلم المستخدم بوجودها." }
    ],
    rSection: {
      intro: "نبني جدول مقارنة RLS vs OLS في R ونطبق مستويات الخصوصية (Data Privacy) لحماية دمج المصادر.",
      libraries: ["dplyr"],
      installCode: `install.packages("dplyr")`,
      rCode: `library(dplyr)

# 1. جدول مقارنة RLS vs OLS كما في الصورة
rls_vs_ols <- tibble(
  Feature = c("What it controls", "Where applied", "Uses DAX", "Dynamic per user", "Best for"),
  RLS = c("Rows of data", "Data Model (Roles)", "Yes", "Yes", "User-specific data"),
  OLS = c("Tables, Columns, Measures", "Data Model (Permissions)", "No", "No", "Hide sensitive fields")
)

print(rls_vs_ols)

# 2. محاكاة مستويات الخصوصية (Privacy Levels)
check_privacy_compatibility <- function(level1, level2) {
  levels_order <- c("None", "Organizational", "Private", "Confidential")
  idx1 <- match(level1, levels_order)
  idx2 <- match(level2, levels_order)
  if (is.na(idx1) || is.na(idx2)) return("Invalid Level")
  if (idx1 == idx2 || "None" %in% c(level1, level2)) return("Allowed")
  return("Blocked by Privacy Firewall")
}

cat("Organizational + Organizational:", check_privacy_compatibility("Organizational", "Organizational"), "\\n")
cat("Private + Organizational:", check_privacy_compatibility("Private", "Organizational"), "\\n")`,
      explanation: [
        "أنشأنا جدول المقارنة البرمجي بين RLS وOLS.",
        "كتبنا دالة تحاكي جدار الحماية الخاص بالخصوصية (Privacy Firewall) الذي يمنع دمج مصادر بمستويات خصوصية غير متوافقة."
      ],
      expectedOutput: "طباعة جدول المقارنة، ثم Allow للتوافق المتطابق و Blocked لدمج Private مع Organizational."
    },
    summary: [
      "الأمان في Power BI متعدد الطبقات وليس مجرد RLS فقط.",
      "Sensitivity Labels تحمي البيانات حتى بعد التصدير عبر Microsoft Purview.",
      "OLS يخفي الحقول الحساسة تماماً بينما RLS يخصص الصفوف."
    ]
  },
  {
    id: 14,
    image: "../img/powerbi/14.jpeg",
    title: "تحسين الأداء في Power BI (Performance Optimization)",
    subtitle: "Performance Optimization in Power BI",
    overview: "تشرح الصورة 9 استراتيجيات عملية لتسريع تحميل التقارير وتقليل استهلاك الموارد: Query Folding، Star Schema، تحسين العلاقات، تقليل المرئيات، Incremental Refresh، Performance Analyzer، تحسين DAX، إزالة الأعمدة، والتجميعات.",
    concepts: [
      { title: "تحسين النموذج والعلاقات", desc: "استخدام Star Schema، تجنب Many-to-Many، اتجاه تصفية Single، إزالة الأعمدة غير المستخدمة." },
      { title: "تحسين الاستعلامات والمرئيات", desc: "Query Folding، Incremental Refresh للبيانات الكبيرة، تقليل عدد المرئيات في الصفحة، استخدام Performance Analyzer." },
      { title: "تحسين DAX والتجميعات", desc: "استخدام VAR لتخزين النتائج الوسيطة، تجنب الحسابات المعقدة في Row Context، وإنشاء Aggregation Tables." }
    ],
    examples: [
      { title: "مثال DAX باستخدام VAR", text: "VAR TotalQty = SUM(Sales[Quantity]) VAR TotalAmt = SUM(Sales[Amount]) RETURN IF(TotalQty > 0, TotalAmt, 0)" }
    ],
    rSection: {
      intro: "نقيس أداء دالة غير محسنة مقابل دالة محسنة باستخدام المتغيرات والفلترة المسبقة في R.",
      libraries: ["dplyr"],
      installCode: `install.packages("dplyr")`,
      rCode: `library(dplyr)

# بيانات كبيرة نسبياً
set.seed(42)
big_sales <- tibble(
  ID = 1:100000,
  Qty = sample(0:10, 100000, replace = TRUE),
  Amount = runif(100000, 10, 100)
)

# الطريقة المحسنة: حساب المتغيرات مرة واحدة (يقابل VAR)
t1 <- system.time({
  res_opt <- big_sales %>%
    mutate(Total_Amt = ifelse(Qty > 0, Amount, 0)) %>%
    summarise(Grand_Total = sum(Total_Amt))
})

cat("النتيجة:", res_opt$Grand_Total, "\\n")
cat("الوقت المستغرق (ثوانٍ):", t1["elapsed"], "\\n")`,
      explanation: [
        "تجنبنا إعادة حساب `Amount` عدة مرات عبر تخزين النتيجة الوسيطة.",
        "استخدمنا متجهات R المدمجة التي تعمل بكفاءة عالية بدلاً من الحلقات.",
        "في Power BI يقابل ذلك استخدام VAR وإزالة الأعمدة غير الضرورية وإنشاء Aggregations."
      ],
      expectedOutput: "طباعة إجمالي المبيعات الصافية والوقت المستغرق بأجزاء من الثانية."
    },
    summary: [
      "صمم النموذج قبل بناء التقارير.",
      "فضل Import Mode ما لم تتطلب الحالة Real-time DirectQuery.",
      "راقب الأداء دورياً بـ Performance Analyzer وDAX Studio."
    ]
  },
  {
    id: 15,
    image: "../img/powerbi/15.jpeg",
    title: "سير عمل مشروع Power BI الواقعي (من المتطلب إلى الإنتاج)",
    subtitle: "Real-Time Business Project Workflow",
    overview: "تستعرض الصورة دورة حياة مشروع واقعي من 11 خطوة لمؤسسة تجزئة (Sales Performance Dashboard) بدءاً من فهم متطلبات العمل وحتى الإنتاج ومراقبة الاستخدام.",
    concepts: [
      { title: "المرحلة التحضيرية (1-4)", desc: "فهم متطلبات العمل ومؤشرات النجاح، جمع البيانات، استخراجها بـ Power Query، وتنظيفها." },
      { title: "مرحلة البناء (5-8)", desc: "بناء النموذج النجمي، كتابة DAX، إنشاء التصورات، واختبار الدقة والفلاتر والأداء." },
      { title: "مرحلة الإطلاق (9-11)", desc: "النشر على Power BI Service، اختبار قبول المستخدمين (UAT)، ثم الإنتاج (Go Live) والمراقبة." }
    ],
    examples: [
      { title: "مشروع تجزئة", text: "بناء لوحة Sales Performance Dashboard لشركة Retail ومتابعة مؤشرات الإيرادات والهوامش لكل فرع." }
    ],
    rSection: {
      intro: "نحاكي خطوات مشروع التجزئة من توليد البيانات الخام، تنظيفها، حساب المقاييس، فحص الجودة (Testing)، حتى إخراج تقرير الإنتاج.",
      libraries: ["dplyr", "tidyr"],
      installCode: `install.packages(c("dplyr", "tidyr"))`,
      rCode: `library(dplyr)

# الخطوة 2-4: جمع البيانات وتنظيفها
raw_retail <- tibble(
  Store = c("Store A", "Store B", "Store A", "Store C", NA),
  Sales = c(12000, 8500, 15000, 9200, 5000),
  Returns = c(200, 150, 300, 100, 50)
)

cleaned <- raw_retail %>%
  drop_na(Store) %>%
  mutate(Net_Sales = Sales - Returns)

# الخطوة 5-6: النمذجة والحساب
kpi_by_store <- cleaned %>%
  group_by(Store) %>%
  summarise(
    Total_Net_Sales = sum(Net_Sales),
    Avg_Return_Rate = round(mean(Returns / Sales) * 100, 2),
    .groups = "drop"
  )

# الخطوة 8: الاختبار الآلي (Testing)
stopifnot(all(kpi_by_store$Total_Net_Sales > 0))
cat("اجتاز المشروع اختبارات الجودة بنجاح!\\n")

# الخطوة 9-11: النشر والملخص النهائي
print(kpi_by_store)`,
      explanation: [
        "حذفنا الصفوف الناقصة (`drop_na`) وحسبنا صافي المبيعات.",
        "أنشأنا اختباراً آلياً `stopifnot` يحاكي خطوة Testing للتأكد من سلامة القيم.",
        "الجدول الناتج `kpi_by_store` يمثل المخرج النهائي المنشور للمستخدمين."
      ],
      expectedOutput: "رسالة نجاح الاختبار ثم جدول صافي المبيعات ومتوسط نسبة المرتجعات لكل متجر."
    },
    summary: [
      "المشروع الناجح يبدأ بفهم العمل وينتهي باختبار المستخدم UAT.",
      "الاختبار في كل مرحلة يمنع تراكم الأخطاء قبل الإنتاج.",
      "توثيق سير العمل يظهر خبرة واقعية في المقابلات."
    ]
  },
  {
    id: 16,
    image: "../img/powerbi/16.jpeg",
    title: "أهم 20 سؤال مقابلة عمل في Power BI (Interview Questions)",
    subtitle: "Power BI Interview Questions - Top 20 Q&A",
    overview: "ملخص مركّز لأكثر 20 سؤالاً شيوعاً في مقابلات Power BI مع إجابات قصيرة ودقيقة تغطي الفروق الجوهرية والمفاهيم الأساسية.",
    concepts: [
      { title: "الفروق الأساسية", desc: "Import vs DirectQuery، DAX vs M، Measure vs Calculated Column، Dataset vs Report، Dashboard vs Report، Cross Filter vs Highlight." },
      { title: "النمذجة والأداء", desc: "Star Schema، RLS، Query Folding، Incremental Refresh، تحسين التقارير البطيئة، أفضل ممارسات النمذجة." },
      { title: "المفاهيم المتقدمة", desc: "CALCULATE، Filter Context، Context Transition، Dataflow، Workspaces، Bookmarks، Drillthrough." }
    ],
    examples: [
      { title: "نصيحة مقابلة", text: "اشرح بمثال واقعي، اذكر حالة الاستخدام، وكن واضحاً ومنظماً." }
    ],
    rSection: {
      intro: "ننشئ بطاقة مراجعة برمجية (Flashcards Dataframe) للأسئلة العشرين في R مع دالة اختبار ذاتي عشوائي.",
      libraries: ["dplyr"],
      installCode: `install.packages("dplyr")`,
      rCode: `library(dplyr)

qa_bank <- tibble(
  Q_Num = 1:5,
  Question = c(
    "Import vs DirectQuery?",
    "DAX vs M Language?",
    "Measure vs Calculated Column?",
    "What is Query Folding?",
    "Cross Filter vs Cross Highlight?"
  ),
  Short_Answer = c(
    "Import caches in memory; DirectQuery fetches live.",
    "DAX for analytics; M for data transformation.",
    "Measure calculated on the fly; Column stored in model.",
    "Pushing transformations to the data source.",
    "Cross Filter filters visuals; Highlight only emphasizes."
  )
)

print(qa_bank)

# اختيار سؤال عشوائي للمراجعة
set.seed(123)
sample_q <- sample_n(qa_bank, 1)
cat("\\nسؤال للمراجعة:", sample_q$Question, "\\n")
cat("الإجابة:", sample_q$Short_Answer, "\\n")`,
      explanation: [
        "مثلنا بنك الأسئلة كجدول منظم في R.",
        "استخدمنا `sample_n()` لسحب سؤال عشوائي لمحاكاة الاختبار الذاتي."
      ],
      expectedOutput: "طباعة جدول بالأسئلة والإجابات ثم سؤال عشوائي مع إجابته المختصرة."
    },
    summary: [
      "أغلب أسئلة المقابلات تدور حول النمذجة، سياق DAX، والأداء.",
      "التمييز بين Measure وCalculated Column سؤال شبه مؤكد.",
      "تدرب على شرح Trade-offs بين الخيارات المختلفة."
    ]
  },
  {
    id: 17,
    image: "../img/powerbi/17.jpeg",
    title: "تعميق الذكاء الزمني (Time Intelligence) وأنماط DAX الآمنة",
    subtitle: "Time Intelligence & Safe DAX Patterns",
    overview: "درس تطبيقي مكمّل يركز على حسابات الوقت الشائعة في Power BI (YTD, MTD, QTD, Previous Year) وتحويلها إلى منطق برمجي آمن في R وربطها بدوال DAX المذكورة في الصور 7 و8 و18.",
    concepts: [
      { title: "حسابات حتى تاريخه (To-Date)", desc: "TOTALYTD / DATESYTD للسنة، TOTALMTD للشهر، TOTALQTD للربع." },
      { title: "المقارنة بالفترة السابقة", desc: "SAMEPERIODLASTYEAR و PREVIOUSYEAR لمقارنة الأداء مع الفترة المكافئة." },
      { title: "القسمة الآمنة DIVIDE", desc: "معالجة القسمة على صفر أو فراغ وإرجاع قيمة بديلة." }
    ],
    examples: [
      { title: "مثال من الصورة", text: "Sales YTD = TOTALYTD([Total Sales], 'Date'[Date])" }
    ],
    rSection: {
      intro: "نحسب المؤشرات التراكمية YTD وMTD ونسبة النمو السنوي باستخدام dplyr وlubridate.",
      libraries: ["dplyr", "lubridate"],
      installCode: `install.packages(c("dplyr", "lubridate"))`,
      rCode: `library(dplyr)
library(lubridate)

daily_sales <- tibble(
  Date = seq(as.Date("2024-01-01"), as.Date("2024-03-10"), by = "week"),
  Sales = seq(100, by = 25, length.out = 10)[1:10]
)

daily_sales <- daily_sales %>%
  mutate(
    Month = floor_date(Date, "month"),
    Year = year(Date),
    Sales_YTD = cumsum(Sales) # محاكاة TOTALYTD
  )

mtd_summary <- daily_sales %>%
  group_by(Month) %>%
  mutate(Sales_MTD = cumsum(Sales)) %>%
  slice_tail(n = 1) %>%
  ungroup()

print(mtd_summary)`,
      explanation: [
        "`cumsum()` يحاكي حساب YTD وMTD التراكمي داخل السنة/الشهر.",
        "`floor_date` يستخرج بداية الشهر للتجميع.",
        "`slice_tail(n = 1)` يعرض أحدث قيمة تراكمية لكل شهر."
      ],
      expectedOutput: "جدول يعرض آخر تاريخ في كل شهر مع إجمالي المبيعات التراكمية YTD وMTD."
    },
    summary: [
      "الذكاء الزمني يتطلب جدول تاريخ متصلاً ومعلماً كـ Date Table.",
      "DIVIDE يحمي التقارير من أخطاء القسمة على الصفر.",
      "cumsum وlag في R يحاكيان YTD وSAMEPERIODLASTYEAR."
    ]
  },
  {
    id: 18,
    image: "../img/powerbi/18.jpeg",
    title: "الملخص الشامل وخريطة الطريق (Cheat Sheet & Roadmap)",
    subtitle: "Power BI Cheat Sheet & Roadmap",
    overview: "اللوحة الختامية التي تجمع كل المفاهيم في مراجعة سريعة: معمارية النظام، تدفق ETL، أساسيات النمذجة، تدفق DAX، دليل التصور، خطوات النشر، قائمة فحص الأداء، وخريطة التعلم.",
    concepts: [
      { title: "المراجعة الشاملة", desc: "تسلسل Architecture → ETL → Data Model → DAX → Visuals → Deployment." },
      { title: "خريطة التعلم (Roadmap)", desc: "Beginner (الأساسيات والتصور) ← Intermediate (النمذجة وDAX) ← Advanced (DAX المتقدم والأمان والتحسين) ← Expert (التكامل والحوكمة والمشاريع الفورية)." },
      { title: "قائمة فحص الأداء", desc: "Query Folding، Star Schema، إزالة الأعمدة، أنواع البيانات الصحيحة، Incremental Refresh، تحسين DAX." }
    ],
    examples: [
      { title: "قائمة النشر", text: "تطوير في Desktop ← نشر في Service ← إعداد Gateway ← تحديث مجدول ← إنشاء Dashboard ← مشاركة وصلاحيات ← مراقبة." }
    ],
    rSection: {
      intro: "ننشئ قائمة فحص آلية (Automated Checklist) في R للتحقق من جاهزية أي نموذج Power BI قبل النشر.",
      libraries: ["dplyr"],
      installCode: `install.packages("dplyr")`,
      rCode: `library(dplyr)

# قائمة فحص جاهزية نموذج Power BI
model_checklist <- tibble(
  Check_Item = c(
    "Query Folding Enabled",
    "Star Schema Applied",
    "Unused Columns Removed",
    "Proper Data Types Used",
    "Measures Used Over Calculated Columns",
    "RLS Configured"
  ),
  Status = c(TRUE, TRUE, TRUE, TRUE, TRUE, FALSE)
) %>%
  mutate(Ready = ifelse(Status, "PASS", "NEEDS FIX"))

print(model_checklist)
cat("\\nنسبة الجاهزية للنشر:",
    round(mean(model_checklist$Status) * 100, 1), "%\\n")`,
      explanation: [
        "أنشأنا قائمة فحص تمثل بنود الأداء والأمان في الصورة.",
        "نحسب نسبة الجاهزية للنشر تلقائياً بناءً على العناصر المكتملة."
      ],
      expectedOutput: "جدول بحالة 6 بنود فحص (5 PASS و1 NEEDS FIX) ونسبة جاهزية 83.3%."
    },
    summary: [
      "أصبحت تمتلك خريطة طريق متكاملة من المبتدئ إلى الخبير في Power BI.",
      "اجمع دائماً بين فهم النموذج، كفاءة DAX، جمال التصميم، والأمان.",
      "واصل التطبيق العملي عبر مشاريع واقعية لترسيخ المفاهيم."
    ]
  }
];
