/* ============================================
   GLIN ICE — JavaScript
============================================ */


/* MENU MOBILE */

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});


document.querySelectorAll(".nav__links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

    });

});


/* BARRA DE PROGRESSO */

const scrollProgress =
    document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    const scrollTop =
        window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (scrollTop / pageHeight) * 100;

    scrollProgress.style.width =
        `${progress}%`;

});


/* CALCULADORA */

const calcProduct =
    document.getElementById("calcProduct");

const calcCustom =
    document.getElementById("calcCustom");

const calcCustomField =
    document.getElementById("customCostField");

const calcPayment =
    document.getElementById("calcPayment");

const calcMargin =
    document.getElementById("calcMargin");

const marginOut =
    document.getElementById("marginOut");

const resultPrice =
    document.getElementById("resultPrice");

const resultBreakdown =
    document.getElementById("resultBreakdown");

const distChart =
    document.getElementById("distChart");

const distLegend =
    document.getElementById("distLegend");


/* FORMATA DINHEIRO */

function money(value) {

    return value.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


/* CALCULAR */

function calculate() {

    let cost;

    if (calcProduct.value === "custom") {

        cost =
            Number(calcCustom.value) || 0;

        calcCustomField.style.display =
            "flex";

    } else {

        cost =
            Number(calcProduct.value);

        calcCustomField.style.display =
            "none";
    }


    const payment =
        Number(calcPayment.value);

    const margin =
        Number(calcMargin.value) / 100;


    marginOut.textContent =
        `${calcMargin.value}%`;


    /*
        Preço = custo / (1 - taxas - margem)
    */

    const tax =
        0.06;

    const guarantee =
        0.05;

    const price =
        cost /
        (1 - tax - guarantee - payment - margin);


    resultPrice.textContent =
        money(price);


    const taxValue =
        price * tax;

    const guaranteeValue =
        price * guarantee;

    const paymentValue =
        price * payment;

    const profitValue =
        price * margin;


    const breakdown = [

        ["Custo do produto", cost],

        ["Impostos (6%)", taxValue],

        ["Garantia (5%)", guaranteeValue],

        ["Pagamento", paymentValue],

        ["Lucro", profitValue]

    ];


    resultBreakdown.innerHTML = "";


    breakdown.forEach(item => {

        const row =
            document.createElement("div");

        row.className =
            "breakdown-row";


        row.innerHTML = `

            <span>${item[0]}</span>

            <strong>${money(item[1])}</strong>

        `;


        resultBreakdown.appendChild(row);

    });


    drawChart(
        cost,
        taxValue,
        guaranteeValue,
        paymentValue,
        profitValue
    );

}


/* GRÁFICO */

function drawChart(
    cost,
    tax,
    guarantee,
    payment,
    profit
) {

    const ctx =
        distChart.getContext("2d");


    const values = [

        cost,
        tax,
        guarantee,
        payment,
        profit

    ];


    const labels = [

        "Produto",
        "Impostos",
        "Garantia",
        "Pagamento",
        "Lucro"

    ];


    const total =
        values.reduce(
            (sum, value) => sum + value,
            0
        );


    ctx.clearRect(
        0,
        0,
        distChart.width,
        distChart.height
    );


    const centerX =
        distChart.width / 2;

    const centerY =
        distChart.height / 2;

    const radius = 130;

    let startAngle =
        -Math.PI / 2;


    values.forEach((value, index) => {

        const slice =
            (value / total) *
            Math.PI * 2;


        ctx.beginPath();

        ctx.moveTo(
            centerX,
            centerY
        );

        ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            startAngle + slice
        );


        const colors = [
            "#071A33",
            "#00E5D3",
            "#4A6FA5",
            "#E8574A",
            "#00A99A"
        ];


        ctx.fillStyle =
            colors[index];

        ctx.fill();


        startAngle += slice;

    });


    /* CENTRO */

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        70,
        0,
        Math.PI * 2
    );

    ctx.fillStyle =
        "#FFFFFF";

    ctx.fill();


    /* LEGENDA */

    distLegend.innerHTML = "";


    values.forEach((value, index) => {

        const li =
            document.createElement("li");


        const percentage =
            ((value / total) * 100)
                .toFixed(1);


        li.innerHTML = `

            <span>${labels[index]}</span>

            <strong>${percentage}%</strong>

        `;


        distLegend.appendChild(li);

    });

}


/* EVENTOS DA CALCULADORA */

calcProduct.addEventListener(
    "change",
    calculate
);


calcCustom.addEventListener(
    "input",
    calculate
);


calcPayment.addEventListener(
    "change",
    calculate
);


calcMargin.addEventListener(
    "input",
    calculate
);


/* PRIMEIRO CÁLCULO */

calculate();