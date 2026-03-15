const units = {
    Length: {
        meter: 1, kilometer: 1000, centimeter: 0.01, millimeter: 0.001,
        mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254
    },
    Weight: {
        kilogram: 1, gram: 0.001, milligram: 0.000001, pound: 0.453592,
        ounce: 0.0283495, ton: 1000, stone: 6.35029
    },
    Temperature: { Celsius: 'C', Fahrenheit: 'F', Kelvin: 'K' },
    Speed: {
        'm/s': 1, 'km/h': 0.277778, 'mph': 0.44704, knot: 0.514444, 'ft/s': 0.3048
    },
    Volume: {
        liter: 1, milliliter: 0.001, gallon: 3.78541, quart: 0.946353,
        cup: 0.236588, 'fl oz': 0.0295735, tablespoon: 0.0147868
    },
    Area: {
        'sq meter': 1, 'sq km': 1e6, 'sq mile': 2.59e6, acre: 4046.86,
        hectare: 10000, 'sq foot': 0.092903, 'sq inch': 0.00064516
    },
    Time: {
        second: 1, minute: 60, hour: 3600, day: 86400, week: 604800, month: 2.628e6, year: 3.154e7
    },
    Data: {
        byte: 1, kilobyte: 1024, megabyte: 1048576, gigabyte: 1073741824,
        terabyte: 1099511627776, bit: 0.125
    }
};

let currentCategory = 'Length';

const $ = id => document.getElementById(id);

// Render tabs
$('tabs').innerHTML = Object.keys(units).map(cat =>
    `<button class="tab ${cat === currentCategory ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
).join('');

$('tabs').addEventListener('click', e => {
    if (!e.target.classList.contains('tab')) return;
    currentCategory = e.target.dataset.cat;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    populateSelects();
    convert();
});

function populateSelects() {
    const unitNames = Object.keys(units[currentCategory]);
    const options = unitNames.map(u => `<option value="${u}">${u}</option>`).join('');
    $('from-unit').innerHTML = options;
    $('to-unit').innerHTML = options;
    if (unitNames.length > 1) $('to-unit').selectedIndex = 1;
}

function convert() {
    const from = $('from-unit').value;
    const to = $('to-unit').value;
    const val = parseFloat($('from-value').value) || 0;

    let result;
    if (currentCategory === 'Temperature') {
        result = convertTemp(val, from, to);
    } else {
        const fromFactor = units[currentCategory][from];
        const toFactor = units[currentCategory][to];
        result = (val * fromFactor) / toFactor;
    }

    $('to-value').value = result % 1 === 0 ? result : parseFloat(result.toPrecision(10));
    $('formula').textContent = `${val} ${from} = ${$('to-value').value} ${to}`;
}

function convertTemp(val, from, to) {
    let celsius;
    if (from === 'Celsius') celsius = val;
    else if (from === 'Fahrenheit') celsius = (val - 32) * 5 / 9;
    else celsius = val - 273.15;

    if (to === 'Celsius') return celsius;
    if (to === 'Fahrenheit') return celsius * 9 / 5 + 32;
    return celsius + 273.15;
}

$('from-value').addEventListener('input', convert);
$('from-unit').addEventListener('change', convert);
$('to-unit').addEventListener('change', convert);

$('swap-btn').addEventListener('click', () => {
    const fromIdx = $('from-unit').selectedIndex;
    $('from-unit').selectedIndex = $('to-unit').selectedIndex;
    $('to-unit').selectedIndex = fromIdx;
    convert();
});

populateSelects();
convert();
