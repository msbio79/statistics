document.addEventListener('DOMContentLoaded', () => {
    initTable();
    setupEventListeners();
    updateSelectOptions();
});

let colCount = 2;
let rowCount = 15;
let lastFocusedCell = null;

function initTable() {
    const tbody = document.getElementById('table-body');
    for (let i = 0; i < rowCount; i++) {
        addRowToDOM(i + 1);
    }
}

function addRowToDOM(index) {
    const tbody = document.getElementById('table-body');
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="row-header">${index}</td>`;
    for(let j=0; j<colCount; j++) {
        tr.innerHTML += `<td contenteditable="true"></td>`;
    }
    tbody.appendChild(tr);
}

function addColumn() {
    colCount++;
    const theadRow = document.getElementById('table-headers');
    const th = document.createElement('th');
    th.contentEditable = true;
    th.textContent = `변수 ${colCount}`;
    theadRow.appendChild(th);

    const rows = document.getElementById('table-body').querySelectorAll('tr');
    rows.forEach(row => {
        const td = document.createElement('td');
        td.contentEditable = true;
        row.appendChild(td);
    });
    updateSelectOptions();
}

function addRow() {
    rowCount++;
    addRowToDOM(rowCount);
}

function removeRow() {
    if (rowCount <= 1) {
        alert("최소 1개의 행이 유지되어야 합니다.");
        return;
    }
    const tbody = document.getElementById('table-body');
    let rowToRemove;
    if (lastFocusedCell && lastFocusedCell.closest('#table-body')) {
        rowToRemove = lastFocusedCell.closest('tr');
        lastFocusedCell = null;
    } else {
        rowToRemove = tbody.lastElementChild;
    }
    
    if (rowToRemove) {
        tbody.removeChild(rowToRemove);
        rowCount--;
        reorderRows();
    }
}

function reorderRows() {
    const rows = document.querySelectorAll('#table-body tr');
    rows.forEach((row, i) => {
        const header = row.querySelector('.row-header');
        if (header) header.textContent = i + 1;
    });
}

function removeColumn() {
    if (colCount <= 1) {
        alert("최소 1개의 열(변수)이 유지되어야 합니다.");
        return;
    }
    const theadRow = document.getElementById('table-headers');
    let colIndex;
    
    if (lastFocusedCell) {
        colIndex = lastFocusedCell.cellIndex;
        if (colIndex === 0) {
            alert("번호 열은 삭제할 수 없습니다.");
            return;
        }
        lastFocusedCell = null;
    } else {
        colIndex = colCount; 
    }

    if (colIndex > 0) {
        theadRow.removeChild(theadRow.children[colIndex]);
        const rows = document.getElementById('table-body').querySelectorAll('tr');
        rows.forEach(row => {
            row.removeChild(row.children[colIndex]);
        });
        colCount--;
        updateSelectOptions();
    }
}

function setupEventListeners() {
    // Nav tabs
    document.querySelectorAll('.nav-links li').forEach(li => {
        li.addEventListener('click', () => {
            document.querySelectorAll('.nav-links li').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(el => el.classList.remove('active'));
            li.classList.add('active');
            
            const target = document.getElementById(li.dataset.tab);
            target.classList.add('active');
            
            if (li.dataset.tab === 'analysis-tab') {
                updateSelectOptions();
            }
        });
    });

    // Table buttons
    document.getElementById('add-row-btn').addEventListener('click', addRow);
    document.getElementById('remove-row-btn').addEventListener('click', removeRow);
    document.getElementById('add-col-btn').addEventListener('click', addColumn);
    document.getElementById('remove-col-btn').addEventListener('click', removeColumn);
    document.getElementById('clear-data-btn').addEventListener('click', () => {
        if(confirm("모든 데이터를 지우시겠습니까?")) {
            const tds = document.querySelectorAll('#table-body td[contenteditable="true"]');
            tds.forEach(td => td.textContent = '');
        }
    });

    const sampleData = {
        'ex1': { headers: ['번호', '성별', '나이', '스마트폰시간'], rows: [['1', '남', 17, 4.5],['2', '남', 17, 5.0],['3', '남', 18, 5.5],['4', '남', 17, 6.0],['5', '여', 18, 4.8],['6', '여', 17, 5.2],['7', '여', 18, 4.5],['8', '여', 17, 5.1]] },
        'ex2': { headers: ['번호', '성별', '나이', '수면시간'], rows: [['1', '남', 17, 7.5],['2', '남', 17, 8.2],['3', '남', 18, 7.8],['4', '남', 17, 8.5],['5', '여', 18, 7.9],['6', '여', 17, 8.1],['7', '여', 18, 7.6],['8', '여', 17, 8.3]] },
        'ex3': { headers: ['번호', '성별', '나이', '턱걸이횟수'], rows: [['1', '남', 17, 8],['2', '남', 18, 12],['3', '남', 17, 10],['4', '남', 18, 7],['5', '여', 17, 2],['6', '여', 18, 1],['7', '여', 17, 3],['8', '여', 18, 1]] },
        'ex4': { headers: ['번호', '성별', '나이', '떡볶이호감도'], rows: [['1', '남', 17, 85],['2', '남', 18, 92],['3', '남', 17, 78],['4', '남', 18, 88],['5', '여', 17, 89],['6', '여', 18, 82],['7', '여', 17, 95],['8', '여', 18, 81]] },
        'ex5': { headers: ['번호', '성별', '나이', '사전점수', '사후점수'], rows: [['1', '남', 17, 55, 75],['2', '남', 18, 62, 80],['3', '남', 17, 48, 68],['4', '남', 18, 70, 85],['5', '여', 17, 50, 72],['6', '여', 18, 65, 88],['7', '여', 17, 58, 76],['8', '여', 18, 45, 65]] },
        'ex6': { headers: ['번호', '성별', '나이', '음악전점수', '음악후점수'], rows: [['1', '남', 17, 75, 72],['2', '남', 18, 80, 82],['3', '남', 17, 68, 68],['4', '남', 18, 85, 83],['5', '여', 17, 72, 75],['6', '여', 18, 88, 86],['7', '여', 17, 76, 77],['8', '여', 18, 65, 63]] }
    };

    document.getElementById('load-sample-btn').addEventListener('change', (e) => {
        const val = e.target.value;
        if (!val) return;
        const sd = sampleData[val];
        
        const currentData = getTableData();
        const hasData = currentData.headers.some(h => currentData.data[h] && currentData.data[h].length > 0);
        if (hasData) {
            if (!confirm("현재 입력된 데이터가 지워지고 예제 데이터로 교체됩니다. 계속하시겠습니까?")) {
                e.target.value = '';
                return;
            }
        }
        
        colCount = sd.headers.length;
        rowCount = Math.max(15, sd.rows.length);

        const theadRow = document.getElementById('table-headers');
        theadRow.innerHTML = '<th class="row-header">#</th>';
        sd.headers.forEach(h => {
            const th = document.createElement('th');
            th.contentEditable = true;
            th.textContent = h;
            theadRow.appendChild(th);
        });

        const tbody = document.getElementById('table-body');
        tbody.innerHTML = '';
        for (let i = 0; i < rowCount; i++) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td class="row-header">${i + 1}</td>`;
            for(let j=0; j<colCount; j++) {
                const tv = (sd.rows[i] && sd.rows[i][j] !== undefined) ? sd.rows[i][j] : '';
                tr.innerHTML += `<td contenteditable="true">${tv}</td>`;
            }
            tbody.appendChild(tr);
        }
        
        updateSelectOptions();
        e.target.value = '';
    });

    const varModal = document.getElementById('var-modal');
    document.getElementById('manage-vars-btn').addEventListener('click', () => {
        const headers = Array.from(document.querySelectorAll('#table-headers th:not(:first-child)')).map(th => th.textContent.trim());
        document.getElementById('var-names-input').value = headers.join(', ');
        varModal.classList.add('active');
    });
    document.getElementById('close-var-modal').addEventListener('click', () => {
        varModal.classList.remove('active');
    });
    document.getElementById('apply-var-names').addEventListener('click', () => {
        const inputStr = document.getElementById('var-names-input').value;
        const newVars = inputStr.split(/[\n,\t]+/).map(s => s.trim()).filter(s => s !== '');
        if(newVars.length === 0) {
            alert("최소 1개의 변수명이 필요합니다.");
            return;
        }
        
        if (newVars.length < colCount) {
             if (!confirm(`현재 ${colCount}개의 변수 중 ${colCount - newVars.length}개가 삭제되어 우측 열 데이터가 지워질 수 있습니다. 계속하시겠습니까?`)) {
                 return;
             }
             // Temporarily bypass the min 1 col check if needed, but newVars.length is at least 1, so removeColumn won't hit the alert inside it.
             while(colCount > newVars.length) {
                 const theadRow = document.getElementById('table-headers');
                 theadRow.removeChild(theadRow.lastElementChild);
                 const rows = document.getElementById('table-body').querySelectorAll('tr');
                 rows.forEach(row => { row.removeChild(row.lastElementChild); });
                 colCount--;
             }
             updateSelectOptions();
        } else if (newVars.length > colCount) {
             while(colCount < newVars.length) {
                 addColumn();
             }
        }
        
        const ths = document.querySelectorAll('#table-headers th:not(:first-child)');
        ths.forEach((th, i) => {
            if(newVars[i]) {
                th.textContent = newVars[i];
            }
        });
        
        updateSelectOptions();
        varModal.classList.remove('active');
    });

    // Analysis types mapping
    const typeToPanel = {
        'descriptive': 'panel-descriptive',
        'one-sample': 'panel-one-sample',
        'independent': 'panel-independent',
        'paired': 'panel-paired'
    };

    document.querySelectorAll('.analysis-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.analysis-btn').forEach(el => el.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle panels without destroying them
            document.querySelectorAll('.options-panel').forEach(p => p.style.display = 'none');
            const targetPanel = typeToPanel[btn.dataset.type];
            if (targetPanel) document.getElementById(targetPanel).style.display = 'block';
        });
    });

    // Run Analysis
    document.getElementById('run-analysis-btn').addEventListener('click', runAnalysis);
    
    // Paste handler
    document.getElementById('table-body').addEventListener('paste', handlePaste);
    
    // Update headers on edit
    document.getElementById('table-headers').addEventListener('input', () => {
        // Only update if analysis tab is active, to reduce lag while editing head in data tab
        if(document.querySelector('.nav-links li[data-tab="analysis-tab"]').classList.contains('active')) {
            updateSelectOptions();
        }
    });

    // Track focused cell for deletion
    document.getElementById('data-table').addEventListener('focusin', (e) => {
        if (e.target.tagName === 'TD' || e.target.tagName === 'TH') {
            lastFocusedCell = e.target;
        }
    });

    window.addEventListener('resize', () => {
        const plots = document.querySelectorAll('[id^="plot-"]');
        plots.forEach(plot => {
            if (plot.innerHTML.trim() !== '') {
                Plotly.Plots.resize(plot);
            }
        });
    });
}

function handlePaste(e) {
    e.preventDefault();
    if(e.target.tagName !== 'TD') return;
    
    const text = (e.clipboardData || window.clipboardData).getData('text');
    const rows = text.trim().split(/\r\n|\n|\r/);
    
    const startRowIndex = e.target.parentElement.rowIndex - 1;
    const startColIndex = e.target.cellIndex - 1;

    // Add rows if necessary
    while (startRowIndex + rows.length > rowCount) {
        addRow();
    }
    
    let maxColsInPaste = 0;
    const parsedRows = rows.map(r => {
        const cells = r.split('\t');
        if (cells.length > maxColsInPaste) maxColsInPaste = cells.length;
        return cells;
    });

    // Add cols if necessary
    while(startColIndex + maxColsInPaste > colCount) {
        addColumn();
    }

    const tbody = document.getElementById('table-body');
    const tableRows = tbody.querySelectorAll('tr');

    parsedRows.forEach((cells, i) => {
        const row = tableRows[startRowIndex + i];
        if(row) {
            cells.forEach((cellData, j) => {
                const td = row.querySelectorAll('td:not(.row-header)')[startColIndex + j];
                if(td) td.textContent = cellData.trim();
            });
        }
    });
}

function getTableData() {
    const headers = Array.from(document.querySelectorAll('#table-headers th:not(:first-child)')).map(th => th.textContent.trim() || '이름없음');
    const rows = document.querySelectorAll('#table-body tr');
    let data = {};
    headers.forEach(h => data[h] = []);
    
    rows.forEach(row => {
        const tds = row.querySelectorAll('td:not(.row-header)');
        const rowData = Array.from(tds).map(td => td.textContent.trim());
        
        // Only process row if at least one cell has data
        if (rowData.some(val => val !== '')) {
            tds.forEach((td, i) => {
                let header = headers[i];
                let val = td.textContent.trim();
                
                if (val !== '') {
                    const numVal = parseFloat(val.replace(/,/g, ''));
                    // If parseable as number and doesn't explicitly look like a non-number code
                    if (!isNaN(numVal) && !isNaN(val.replace(/,/g, ''))) {
                        data[header].push(numVal);
                    } else {
                        data[header].push(val); // Strings for categories (e.g. Male, Female)
                    }
                } else {
                    data[header].push(null);
                }
            });
        }
    });
    return { data, headers };
}

function updateSelectOptions() {
    const { headers } = getTableData();

    // Update all selects but preserve selection
    const selects = document.querySelectorAll('#analysis-options select:not(#desc-group)');
    
    const groupSelect = document.getElementById('desc-group');
    if (groupSelect) {
        const oldGroupVal = groupSelect.value;
        groupSelect.innerHTML = '<option value="">(전체 데이터 - 집단 구분 안함)</option>';
        headers.forEach(h => {
            const opt = document.createElement('option');
            opt.value = h; opt.textContent = h;
            groupSelect.appendChild(opt);
        });
        if (headers.includes(oldGroupVal)) groupSelect.value = oldGroupVal;
    }

    const descVarsContainer = document.getElementById('desc-vars');
    if (descVarsContainer && descVarsContainer.tagName === 'DIV') {
        const checkedVals = Array.from(descVarsContainer.querySelectorAll('input:checked')).map(cb => cb.value);
        descVarsContainer.innerHTML = '';
        headers.forEach(h => {
            const label = document.createElement('label');
            label.style.display = 'block';
            label.style.marginBottom = '8px';
            label.style.cursor = 'pointer';
            label.style.display = 'flex';
            label.style.alignItems = 'center';
            
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.value = h;
            cb.style.marginRight = '8px';
            cb.style.transform = 'scale(1.2)';
            
            if (checkedVals.includes(h)) cb.checked = true;
            
            label.appendChild(cb);
            label.appendChild(document.createTextNode(h));
            descVarsContainer.appendChild(label);
        });
    }

    selects.forEach(sel => {
        const oldVals = Array.from(sel.selectedOptions).map(o => o.value);
        sel.innerHTML = '';
        headers.forEach(h => {
            const opt = document.createElement('option');
            opt.value = h; opt.textContent = h;
            sel.appendChild(opt);
        });
        
        // Restore old selection
        Array.from(sel.options).forEach(opt => {
            if(oldVals.includes(opt.value)) opt.selected = true;
        });
    });
}

function runAnalysis() {
    const activeType = document.querySelector('.analysis-btn.active').dataset.type;
    const { data } = getTableData();
    
    const resultsPlaceholder = document.getElementById('results-placeholder');
    const resultsContent = document.getElementById('results-content');
    
    resultsPlaceholder.style.display = 'none';
    resultsContent.style.display = 'block';
    resultsContent.innerHTML = ''; // reset
    
    try {
        if (activeType === 'descriptive') {
            const checkedInputs = document.querySelectorAll('#desc-vars input:checked');
            const vars = Array.from(checkedInputs).map(cb => cb.value);
            const groupVar = document.getElementById('desc-group').value;
            
            if (vars.length === 0) throw new Error("분석할 측정 변수를 1개 이상 선택해주세요.");
            runDescriptive(vars, groupVar, data, resultsContent);
            
        } else if (activeType === 'one-sample') {
            const v = document.getElementById('one-var').value;
            const mu = parseFloat(document.getElementById('one-val').value);
            if(isNaN(mu)) throw new Error("유효한 검정 기준값을 입력해주세요.");
            if(!v) throw new Error("검정할 변수를 선택해주세요.");
            runOneSample(v, mu, data, resultsContent);
            
        } else if (activeType === 'independent') {
            const groupVar = document.getElementById('ind-group').value;
            const depVar = document.getElementById('ind-var').value;
            if(!groupVar || !depVar) throw new Error("집단 구분 변수와 측정 변수를 모두 선택해주세요.");
            if(groupVar === depVar) throw new Error("서로 다른 두 변수를 선택해주세요.");
            runIndependent(groupVar, depVar, data, resultsContent);
            
        } else if (activeType === 'paired') {
            const v1 = document.getElementById('pair-var1').value;
            const v2 = document.getElementById('pair-var2').value;
            if(!v1 || !v2) throw new Error("사전, 사후 변수를 모두 선택해주세요.");
            if(v1 === v2) throw new Error("서로 다른 두 변수를 선택해주세요.");
            runPaired(v1, v2, data, resultsContent);
        }
    } catch (e) {
        resultsContent.innerHTML = `<div class="result-section" style="border-left: 4px solid var(--danger);">
            <h3 style="color: var(--danger);">오류 발생</h3>
            <p>${e.message}</p>
        </div>`;
    }
}

// Helper functions using jStat
function getStats(arr) {
    const validData = arr.filter(v => typeof v === 'number' && !isNaN(v));
    if(validData.length === 0) return {n:0, mean:NaN, sd:NaN, se:NaN, raw:[]};
    const mean = jStat.mean(validData);
    const sd = jStat.stdev(validData, true); // true for sample stdev (n-1)
    const se = sd / Math.sqrt(validData.length);
    return {n: validData.length, mean: mean, sd: sd, se: se, raw: validData};
}

function format(num) {
    if (typeof num !== 'number' || isNaN(num)) return '-';
    return Number.isInteger(num) ? num : parseFloat(num.toFixed(3));
}

function formatP(num) {
    if (typeof num !== 'number' || isNaN(num)) return '-';
    return num < 0.001 ? '< .001' : num.toFixed(3);
}

function generateInterpretation(p, prefix) {
    if (isNaN(p)) return '';
    let text = "";
    if (p < 0.05) {
        text = `<strong>유의미한 차이 발견!</strong><br>p-value가 0.05보다 작으므로 (p = ${formatP(p)}), ${prefix} 통계적으로 <strong>유의미한 차이가 있습니다.</strong>`;
    } else {
        text = `<strong>유의미한 차이 없음.</strong><br>p-value가 0.05보다 크거나 같으므로 (p = ${formatP(p)}), ${prefix} 통계적으로 <strong>유의미한 차이가 있다고 볼 수 없습니다.</strong> (우연에 의한 차이일 가능성이 높습니다)`;
    }
    return `<div class="interpretation">${text}</div>`;
}

// 1. Descriptive Statistics
function runDescriptive(vars, groupVar, data, container) {
    let ht = `<div class="result-section">
                <h3>기술통계 (Descriptive Statistics)</h3>`;
                
    const hasGroup = groupVar && data[groupVar];
    let groups = [];
    if (hasGroup) {
        groups = [...new Set(data[groupVar].filter(x => x !== null && x !== ''))];
        ht += `<p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:15px;">※ [${groupVar}] 변수에 따라 집단별로 분석되었습니다.</p>`;
    }

    ht += `<table class="jamovi-table">
              <thead><tr><th>변수명</th>${hasGroup ? '<th style="text-align: left;">집단명</th>' : ''}<th>N (표본수)</th><th>평균 (Mean)</th><th>표준편차 (SD)</th><th>최소값 (Min)</th><th>최대값 (Max)</th></tr></thead>
              <tbody>`;
    
    let plotTraces = [];
    
    vars.forEach(v => {
        const arr = data[v];
        if(!arr) return;

        if (hasGroup && groups.length > 0) {
            groups.forEach((g, i) => {
                let groupArr = [];
                for(let j=0; j<arr.length; j++) {
                    if(data[groupVar][j] === g && typeof arr[j] === 'number') {
                        groupArr.push(arr[j]);
                    }
                }
                
                const stats = getStats(groupArr);
                if (stats.n > 0) {
                    ht += `<tr>
                        ${i === 0 ? `<td rowspan="${groups.length}">${v}</td>` : ''}
                        <td style="text-align: left;">${g}</td>
                        <td>${stats.n}</td>
                        <td>${format(stats.mean)}</td>
                        <td>${format(stats.sd)}</td>
                        <td>${format(Math.min(...groupArr))}</td>
                        <td>${format(Math.max(...groupArr))}</td>
                    </tr>`;
                    
                    plotTraces.push({
                        y: groupArr,
                        type: 'box',
                        name: `${v} (${g})`,
                        boxmean: true,
                        boxpoints: 'all', jitter: 0.3, pointpos: -1.8
                    });
                } else {
                    ht += `<tr>${i === 0 ? `<td>${v}</td>` : ''}<td style="text-align: left;">${g}</td><td colspan="5">데이터 없음</td></tr>`;
                }
            });
        } else {
            const stats = getStats(arr);
            if(stats.n > 0) {
                ht += `<tr>
                    <td>${v}</td>
                    <td>${stats.n}</td>
                    <td>${format(stats.mean)}</td>
                    <td>${format(stats.sd)}</td>
                    <td>${format(Math.min(...stats.raw))}</td>
                    <td>${format(Math.max(...stats.raw))}</td>
                </tr>`;
                plotTraces.push({
                    y: stats.raw, type: 'box', name: v, 
                    boxmean: true, boxpoints: 'all', jitter: 0.3, pointpos: -1.8
                });
            } else {
                ht += `<tr><td>${v}</td><td colspan="5" style="text-align:center;">숫자 데이터가 없습니다.</td></tr>`;
            }
        }
    });
    ht += `</tbody></table></div>`;
    
    // Only show box plot if there are valid numerical variables to plot
    if (plotTraces.length > 0) {
        ht += `<div class="result-section">
                <h3>분포 그래프 (Box Plots)</h3>
                <div id="plot-desc" style="width:100%; height:450px;"></div>
               </div>`;
        container.innerHTML = ht;
        
        Plotly.newPlot('plot-desc', plotTraces, { 
            title: '데이터 분포 비교',
            margin: { t: 40, b: 40, l: 50, r: 20 },
            showlegend: hasGroup
        }, {responsive: true});
    } else {
        container.innerHTML = ht;
    }
}

// 2. One-Sample T-Test
function runOneSample(v, mu, data, container) {
    const arr = data[v];
    const stats = getStats(arr);
    
    if(stats.n < 2) throw new Error("데이터가 부족합니다 (최소 2개 이상의 숫자 필요).");
    
    const t = (stats.mean - mu) / stats.se;
    const df = stats.n - 1;
    const p = jStat.studentt.cdf(-Math.abs(t), df) * 2;
    
    let ht = `<div class="result-section">
                <h3>단일표본 T검정 (One-Sample T-Test)</h3>
                <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:15px;">검정 기준값(Test Value) = ${mu}</p>
                <table class="jamovi-table">
                  <thead><tr><th>변수</th><th>t (통계값)</th><th>df (자유도)</th><th>p (유의확률)</th><th>평균 차이</th></tr></thead>
                  <tbody>
                    <tr><td>${v}</td><td>${format(t)}</td><td>${df}</td><td>${formatP(p)}</td><td>${format(stats.mean - mu)}</td></tr>
                  </tbody>
                </table>
                ${generateInterpretation(p, `변수 [${v}]의 평균은 기준값(${mu})과`)}
              </div>`;
    
    ht += `<div class="result-section">
             <h3>요약 통계량</h3>
             <table class="jamovi-table">
                  <thead><tr><th>변수</th><th>N (표본수)</th><th>평균</th><th>표준편차</th><th>표준오차 (SE)</th></tr></thead>
                  <tbody><tr><td>${v}</td><td>${stats.n}</td><td>${format(stats.mean)}</td><td>${format(stats.sd)}</td><td>${format(stats.se)}</td></tr></tbody>
             </table>
           </div>`;
    
    ht += `<div class="result-section">
             <h3>분포 그래프 및 검정값</h3>
             <div id="plot-one" style="width:100%; height:400px;"></div>
           </div>`;
    
    container.innerHTML = ht;
    
    const plotData = [{
        y: stats.raw, type: 'box', name: v, 
        boxmean: true, boxpoints: 'all', jitter: 0.3, pointpos: -1.8, marker: { color: '#5c6bc0' }
    }];
    
    Plotly.newPlot('plot-one', plotData, { 
        title: '데이터 분포 비교',
        margin: { t: 40, b: 40, l: 50, r: 20 },
        shapes: [{
            type: 'line', x0: -0.4, x1: 0.4, y0: mu, y1: mu, 
            line: {color: 'rgba(239, 83, 80, 0.8)', width: 3, dash: 'dot'}
        }],
        annotations: [{
            x: 0.45, y: mu, xref: 'x', yref: 'y',
            text: `기준값: ${mu}`, showarrow: false, font: {color: '#ef5350'}
        }]
    }, {responsive: true});
}

// 3. Independent Samples T-Test (Group + Dependent Variable)
function runIndependent(groupVar, depVar, data, container) {
    const rawGroups = data[groupVar];
    const rawDep = data[depVar];
    
    if(!rawGroups || !rawDep) throw new Error("변수가 유효하지 않습니다.");
    
    // Extract valid groups
    const validData = [];
    for(let i=0; i<rawGroups.length; i++) {
        const g = rawGroups[i];
        const v = rawDep[i];
        if (g !== null && g !== '' && typeof v === 'number' && !isNaN(v)) {
            validData.push({g, v});
        }
    }
    
    if(validData.length === 0) throw new Error("분석을 수행할 유효한 데이터 쌍(집단명+측정값)이 없습니다.");
    
    const groups = [...new Set(validData.map(d => d.g))];
    if (groups.length !== 2) {
        throw new Error(`독립표본 T검정은 반드시 2개의 집단을 비교해야 합니다. 현재 발견된 집단 목록: ${groups.join(', ') || '없음'}`);
    }
    
    const group1 = groups[0];
    const group2 = groups[1];
    
    const arr1 = validData.filter(d => d.g === group1).map(d => d.v);
    const arr2 = validData.filter(d => d.g === group2).map(d => d.v);
    
    if(arr1.length < 2 || arr2.length < 2) {
         throw new Error("각 집단의 데이터가 충분하지 않습니다 (집단당 최소 2개 이상의 숫자 필요).");
    }
    
    const s1 = getStats(arr1);
    const s2 = getStats(arr2);
    
    // Welch's t-test (variance not assumed equal)
    const var1 = Math.pow(s1.sd, 2);
    const var2 = Math.pow(s2.sd, 2);
    
    const seDiff = Math.sqrt((var1/s1.n) + (var2/s2.n));
    const t = (s1.mean - s2.mean) / seDiff;
    
    const dfNum = Math.pow((var1/s1.n) + (var2/s2.n), 2);
    const dfDen = Math.pow(var1/s1.n, 2)/(s1.n-1) + Math.pow(var2/s2.n, 2)/(s2.n-1);
    const df = dfNum / dfDen;
    
    const p = jStat.studentt.cdf(-Math.abs(t), df) * 2;
    
    let ht = `<div class="result-section">
                <h3>독립표본 T검정 (Independent Samples T-Test)</h3>
                <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:15px;">※ 비교 기준(종속변수): ${depVar} / 검정방식: Welch's T-Test (등분산 가정 안함)</p>
                <table class="jamovi-table">
                  <thead><tr><th>분석 집단명</th><th>t (통계값)</th><th>df (자유도)</th><th>p (유의확률)</th><th>평균 차이</th></tr></thead>
                  <tbody>
                    <tr><td>${group1} - ${group2}</td><td>${format(t)}</td><td>${format(df)}</td><td>${formatP(p)}</td><td>${format(s1.mean - s2.mean)}</td></tr>
                  </tbody>
                </table>
                ${generateInterpretation(p, `[${group1}] 집단과 [${group2}] 집단 간에는`)}
              </div>`;
              
    ht += `<div class="result-section">
            <h3>집단별 요약 통계량</h3>
            <table class="jamovi-table">
                 <thead><tr><th>집단 (Group)</th><th>N (표본수)</th><th>평균</th><th>표준편차</th><th>표준오차 (SE)</th></tr></thead>
                 <tbody>
                  <tr><td style="text-align: left;">${group1}</td><td>${s1.n}</td><td>${format(s1.mean)}</td><td>${format(s1.sd)}</td><td>${format(s1.se)}</td></tr>
                  <tr><td style="text-align: left;">${group2}</td><td>${s2.n}</td><td>${format(s2.mean)}</td><td>${format(s2.sd)}</td><td>${format(s2.se)}</td></tr>
                 </tbody>
            </table>
           </div>`;
          
    ht += `<div class="result-section">
            <h3>집단간 분포 비교 (Box Plots)</h3>
            <div id="plot-ind" style="width:100%; height:400px;"></div>
           </div>`;
           
    container.innerHTML = ht;

    const plotData = [
        { y: arr1, type: 'box', name: group1, boxmean: true, boxpoints: 'all', jitter: 0.3, pointpos: -1.8 },
        { y: arr2, type: 'box', name: group2, boxmean: true, boxpoints: 'all', jitter: 0.3, pointpos: -1.8 }
    ];
    Plotly.newPlot('plot-ind', plotData, { 
        title: '두 집단의 측정값 분포 및 평균 비교',
        margin: { t: 40, b: 40, l: 50, r: 20 },
        showlegend: false
    }, {responsive: true});
}

// 4. Paired Samples T-Test
function runPaired(v1, v2, data, container) {
    const raw1 = data[v1];
    const raw2 = data[v2];
    
    let pairs1 = [];
    let pairs2 = [];
    let diffs = [];
    
    const maxLen = Math.max(raw1.length, raw2.length);
    for(let i=0; i<maxLen; i++) {
        const val1 = raw1[i];
        const val2 = raw2[i];
        if(typeof val1 === 'number' && typeof val2 === 'number' && !isNaN(val1) && !isNaN(val2)) {
            pairs1.push(val1);
            pairs2.push(val2);
            diffs.push(val1 - val2);
        }
    }
    
    if(diffs.length < 2) throw new Error("분석 가능한 유효한 데이터 쌍(Pair)이 부족합니다.");
    
    const statsDiff = getStats(diffs);
    const t = statsDiff.mean / statsDiff.se;
    const df = statsDiff.n - 1;
    const p = jStat.studentt.cdf(-Math.abs(t), df) * 2;
    
    const s1 = getStats(pairs1);
    const s2 = getStats(pairs2);
    
    let ht = `<div class="result-section">
                <h3>대응표본 T검정 (Paired Samples T-Test)</h3>
                <table class="jamovi-table">
                  <thead><tr><th>대응쌍 (Pairs)</th><th>평균 차이</th><th>t (통계값)</th><th>df (자유도)</th><th>p (유의확률)</th></tr></thead>
                  <tbody>
                    <tr><td>${v1} - ${v2}</td><td>${format(statsDiff.mean)}</td><td>${format(t)}</td><td>${df}</td><td>${formatP(p)}</td></tr>
                  </tbody>
                </table>
                ${generateInterpretation(p, `[${v1}]와(과) [${v2}] 간에는`)}
              </div>`;
              
    ht += `<div class="result-section">
            <h3>대응쌍 요약 통계량</h3>
            <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:15px;">※ 결측치가 제외된 유효 데이터 기준 (표본수 N=${statsDiff.n})</p>
            <table class="jamovi-table">
                 <thead><tr><th>변수</th><th>N (표본수)</th><th>평균</th><th>표준편차</th><th>표준오차 (SE)</th></tr></thead>
                 <tbody>
                  <tr><td>${v1}</td><td>${s1.n}</td><td>${format(s1.mean)}</td><td>${format(s1.sd)}</td><td>${format(s1.se)}</td></tr>
                  <tr><td>${v2}</td><td>${s2.n}</td><td>${format(s2.mean)}</td><td>${format(s2.sd)}</td><td>${format(s2.se)}</td></tr>
                 </tbody>
            </table>
           </div>`;
            
    ht += `<div class="result-section">
            <h3>사전-사후 변화 추이 (Paired Scatter)</h3>
            <div id="plot-pair" style="width:100%; height:450px;"></div>
           </div>`;
           
    container.innerHTML = ht;
    
    const plotData = [];
    for(let i=0; i<diffs.length; i++) {
        plotData.push({
            x: [v1, v2], y: [pairs1[i], pairs2[i]],
            type: 'scatter', mode: 'lines+markers',
            line: {color: 'rgba(92, 107, 192, 0.2)', width: 1},
            marker: {size: 6, color: '#9fa8da'}, showlegend: false, hoverinfo: 'y'
        });
    }
    plotData.push({
        x: [v1, v2], y: [s1.mean, s2.mean],
        type: 'scatter', mode: 'lines+markers',
        line: {color: '#ef5350', width: 4}, marker: {size: 10, color: '#ef5350'},
        name: '평균 변화 (Mean)', showlegend: true
    });
    
    Plotly.newPlot('plot-pair', plotData, { 
        title: '동일 객체의 변화량 및 평균 추세',
        margin: { t: 40, b: 40, l: 50, r: 20 }, xaxis: { type: 'category' }
    }, {responsive: true});
}
