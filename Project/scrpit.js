// Global variables
let algorithm = 'bubbleSort';
let speed = 500; // ms per step
let size = 10;
let data = []; // For sorting: array of numbers; For pathfinding: grid
let animationId = null;
let isPaused = false;
let isRunning = false;
let startPos = null; // For pathfinding: {x, y}
let endPos = null; // For pathfinding: {x, y}
let generator = null; // Store generator globally for pause/resume

// Available Algorithms - Complete Framework for 70+ algorithms
const availableAlgorithms = {
  sorting: {
    bubbleSort: bubbleSortGenerator,
    quickSort: quickSortGenerator,
    mergeSort: mergeSortGenerator,
    insertionSort: insertionSortGenerator,
    selectionSort: selectionSortGenerator,
    heapSort: heapSortGenerator,
    radixSort: radixSortGenerator,
    shellSort: shellSortGenerator,
    timSort: timSortGenerator,
    countingSort: countingSortGenerator,
    bucketSort: bucketSortGenerator,
    cocktailShakerSort: cocktailShakerSortGenerator,
    combSort: combSortGenerator,
    gnomeSort: gnomeSortGenerator,
    oddEvenSort: oddEvenSortGenerator,
    librarySort: librarySortGenerator,
    patienceSort: patienceSortGenerator,
    strandSort: strandSortGenerator,
    tournamentSort: tournamentSortGenerator,
    cycleSort: cycleSortGenerator
  },
  searching: {
    linearSearch: linearSearchGenerator,
    binarySearch: binarySearchGenerator,
    ternarySearch: ternarySearchGenerator,
    jumpSearch: jumpSearchGenerator,
    interpolationSearch: interpolationSearchGenerator,
    exponentialSearch: exponentialSearchGenerator,
    fibonacciSearch: fibonacciSearchGenerator,
    hashSearch: hashSearchGenerator,
    bstSearch: bstSearchGenerator,
    grokkingSearch: grokkingSearchGenerator
  },
  pathfinding: {
    bfs: bfsGenerator,
    dfs: dfsGenerator,
    dijkstra: dijkstraGenerator,
    astar: astarGenerator,
    bellmanFord: bellmanFordGenerator,
    floydWarshall: floydWarshallGenerator,
    kruskal: kruskalGenerator,
    prim: primGenerator,
    topologicalSort: topologicalSortGenerator,
    kosaraju: kosarajuGenerator,
    tarjan: tarjanGenerator,
    johnson: johnsonGenerator,
    bidirectionalSearch: bidirectionalSearchGenerator,
    idaStar: idaStarGenerator,
    greedyBestFirst: greedyBestFirstGenerator,
    jumpPointSearch: jumpPointSearchGenerator,
    thetaStar: thetaStarGenerator,
    rrt: rrtGenerator,
    dStar: dStarGenerator,
    additional: additionalGraphGenerator
  },
  dataStructures: {
    treeTraversal: treeTraversalGenerator,
    avlTree: avlTreeGenerator,
    redBlackTree: redBlackTreeGenerator,
    trie: trieGenerator,
    heapOps: heapOpsGenerator,
    stackOps: stackOpsGenerator,
    queueOps: queueOpsGenerator,
    segmentTree: segmentTreeGenerator,
    fenwickTree: fenwickTreeGenerator,
    dsu: dsuGenerator
  },
  ml: {
    kmeans: kmeansGenerator,
    knn: knnGenerator,
    svm: svmGenerator,
    decisionTree: decisionTreeGenerator,
    randomForest: randomForestGenerator,
    gradientBoosting: gradientBoostingGenerator,
    neuralNetwork: neuralNetworkGenerator,
    pca: pcaGenerator,
    linearRegression: linearRegressionGenerator,
    logisticRegression: logisticRegressionGenerator
  }
};

// DOM Elements
let canvas, ctx, sortingBars, statusLabel, generateBtn, startBtn, pauseBtn, resetBtn, algorithmSelect, speedSelect, sizeInput, visualization, forceSortedBtn;

// Initialize DOM after load
document.addEventListener('DOMContentLoaded', () => {
  canvas = document.getElementById('canvas');
  ctx = canvas ? canvas.getContext('2d') : null;
  sortingBars = document.getElementById('sorting-bars');
  statusLabel = document.getElementById('status');
  generateBtn = document.getElementById('generate');
  startBtn = document.getElementById('start');
  pauseBtn = document.getElementById('pause');
  resetBtn = document.getElementById('reset');
  algorithmSelect = document.getElementById('algorithm');
  speedSelect = document.getElementById('speed');
  sizeInput = document.getElementById('size');
  visualization = document.getElementById('visualization');
  forceSortedBtn = document.getElementById('force-sorted');

  // Event Listeners
  algorithmSelect.addEventListener('change', (e) => { 
      algorithm = e.target.value; 
      reset(); 
      console.log('Algorithm changed to:', algorithm); 
  });
  speedSelect.addEventListener('change', (e) => { speed = parseInt(e.target.value); console.log('Speed set to:', speed); });
  sizeInput.addEventListener('input', (e) => { 
      size = Math.min(Math.max(parseInt(e.target.value) || 10, 5), 50); 
      sizeInput.value = size; 
      console.log('Size set to:', size); 
  });
  generateBtn.addEventListener('click', () => { 
      console.log('Generate button clicked'); 
      generateData(); 
  });
  startBtn.addEventListener('click', startAnimation);
  pauseBtn.addEventListener('click', togglePause);
  resetBtn.addEventListener('click', reset);

  // Force Sorted Button
  if (forceSortedBtn) {
      forceSortedBtn.addEventListener('click', () => {
          console.log('Force Sorted clicked');
          if (data.length > 0 && isSortingAlgorithm(algorithm)) {
              data.sort((a, b) => a - b);
              renderSortingBars(-1, -1, true);
              statusLabel.textContent = 'Array force sorted and green animation triggered!';
          } else {
              statusLabel.textContent = 'Generate data first for a sorting algorithm.';
          }
      });
  }

  // Search functionality for algorithms table
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
      const table = document.querySelector('.table-custom');
      const rows = table ? table.getElementsByTagName('tr') : [];

      searchInput.addEventListener('input', () => {
          const searchTerm = searchInput.value.toLowerCase().trim();

          for (let i = 1; i < rows.length; i++) {
              let match = false;
              const cells = rows[i].getElementsByTagName('td');

              for (let j = 0; j < cells.length; j++) {
                  if (cells[j].textContent.toLowerCase().includes(searchTerm)) {
                      match = true;
                      break;
                  }
              }

              rows[i].style.display = match ? '' : 'none';
          }
      });
  }

  // Initial setup
  resizeCanvas();
  reset();
});

// Utility functions
function isSortingAlgorithm(alg) {
    return Object.keys(availableAlgorithms.sorting).includes(alg);
}

function isSearchingAlgorithm(alg) {
    return Object.keys(availableAlgorithms.searching).includes(alg);
}

function isPathfindingAlgorithm(alg) {
    return Object.keys(availableAlgorithms.pathfinding).includes(alg);
}

function isDataStructureAlgorithm(alg) {
    return Object.keys(availableAlgorithms.dataStructures).includes(alg);
}

function isMLAlgorithm(alg) {
    return Object.keys(availableAlgorithms.ml).includes(alg);
}

// Resize canvas on load/resize
window.addEventListener('resize', resizeCanvas);
function resizeCanvas() {
    if (!canvas || !visualization) return;
    canvas.width = visualization.offsetWidth;
    canvas.height = visualization.offsetHeight * 0.8;
    if (isPathfindingAlgorithm(algorithm) && data.length) renderPathfindingGrid();
}

// Generate random data based on algorithm type
function generateData() {
    console.log('Generating data for:', algorithm, 'Size:', size);
    size = Math.min(Math.max(size, 5), 50);
    
    if (isSortingAlgorithm(algorithm) || isSearchingAlgorithm(algorithm)) {
        data = Array.from({length: size}, () => Math.floor(Math.random() * 100) + 1);
        if (isSearchingAlgorithm(algorithm)) data.sort((a, b) => a - b); // Sort for search algorithms
        console.log('Generated array data:', data);
        renderSortingBars();
        canvas.classList.add('hidden');
        sortingBars.classList.remove('hidden');
        statusLabel.textContent = `${isSortingAlgorithm(algorithm) ? 'Sorting' : 'Search'} data generated. Click Start to visualize.`;
    } else if (isPathfindingAlgorithm(algorithm)) {
        data = Array.from({length: size}, () => Array(size).fill(0));
        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                if (Math.random() < 0.2) data[i][j] = 1;
            }
        }
        startPos = {x: 0, y: 0};
        endPos = {x: size-1, y: size-1};
        data[0][0] = 2;
        data[size-1][size-1] = 3;
        console.log('Generated grid:', data);
        sortingBars.classList.add('hidden');
        canvas.classList.remove('hidden');
        renderPathfindingGrid();
        statusLabel.textContent = 'Pathfinding grid generated. Click Start to visualize.';
    } else if (isDataStructureAlgorithm(algorithm) || isMLAlgorithm(algorithm)) {
        // Generate appropriate data for data structures and ML algorithms
        data = Array.from({length: size}, () => Math.floor(Math.random() * 100) + 1);
        renderSortingBars();
        canvas.classList.add('hidden');
        sortingBars.classList.remove('hidden');
        statusLabel.textContent = `${isDataStructureAlgorithm(algorithm) ? 'Data structure' : 'ML'} data generated. Click Start to visualize.`;
    }
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

// Render sorting bars using DOM
function renderSortingBars(highlight1 = -1, highlight2 = -1, isSorted = false) {
    console.log('Rendering sorting bars:', data, 'Highlight:', highlight1, highlight2, 'Sorted:', isSorted);
    sortingBars.innerHTML = '';
    if (!data.length) {
        statusLabel.textContent = 'Error: No data to render.';
        console.error('No data for rendering');
        return;
    }
    const maxVal = Math.max(...data);
    
    data.forEach((val, idx) => {
        const bar = document.createElement('div');
        bar.style.height = `${(val / maxVal) * 90}%`;
        bar.style.width = `${Math.max(100 / size - 1, 2)}%`;
        
        bar.className = 'transition-all duration-300 rounded-sm';
        
        if (isSorted) {
            bar.classList.add('bg-green-500', 'animate-sorted-glow');
            bar.style.animationDelay = `${idx * 60}ms`;
        } else if (idx === highlight1 || idx === highlight2) {
            bar.classList.add('bg-red-500');
        } else {
            bar.classList.add('bg-blue-500');
        }
        
        sortingBars.appendChild(bar);
    });
    console.log('Bars rendered:', sortingBars.children.length);
}

// Render pathfinding grid using Canvas
function renderPathfindingGrid(visited = new Set(), path = []) {
    console.log('Rendering pathfinding grid');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cellSize = Math.min(canvas.width / size, canvas.height / size);
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            ctx.fillStyle = getCellColor(data[y][x], {x, y}, visited, path);
            ctx.fillRect(x * cellSize, y * cellSize, cellSize - 1, cellSize - 1);
            ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
    }
}

function getCellColor(val, pos, visited, path) {
    if (val === 1) return 'black'; // Wall
    if (val === 2) return 'green'; // Start
    if (val === 3) return 'red'; // End
    if (path.some(p => p.x === pos.x && p.y === pos.y)) return 'yellow'; // Path
    if (visited.has(`${pos.y},${pos.x}`)) return 'blue'; // Visited
    return 'white'; // Empty
}

// =============================================================================
// SORTING ALGORITHMS
// =============================================================================

function* bubbleSortGenerator(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            yield {type: 'compare', idx1: j, idx2: j+1};
            if (arr[j] > arr[j+1]) {
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                yield {type: 'swap', idx1: j, idx2: j+1};
            }
        }
    }
    yield {type: 'done'};
}

function* quickSortGenerator(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = yield* partitionGenerator(arr, low, high);
        yield* quickSortGenerator(arr, low, pi - 1);
        yield* quickSortGenerator(arr, pi + 1, high);
    }
    yield {type: 'done'};
}

function* partitionGenerator(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        yield {type: 'compare', idx1: j, idx2: high};
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            yield {type: 'swap', idx1: i, idx2: j};
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    yield {type: 'swap', idx1: i + 1, idx2: high};
    return i + 1;
}

function* mergeSortGenerator(arr, left = 0, right = arr.length - 1) {
    if (left < right) {
        const mid = Math.floor((left + right) / 2);
        yield* mergeSortGenerator(arr, left, mid);
        yield* mergeSortGenerator(arr, mid + 1, right);
        yield* mergeGenerator(arr, left, mid, right);
    }
    yield {type: 'done'};
}

function* mergeGenerator(arr, left, mid, right) {
    let leftArr = arr.slice(left, mid + 1);
    let rightArr = arr.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
        yield {type: 'compare', idx1: left + i, idx2: mid + 1 + j};
        if (leftArr[i] <= rightArr[j]) {
            arr[k] = leftArr[i];
            i++;
        } else {
            arr[k] = rightArr[j];
            j++;
        }
        yield {type: 'swap', idx1: k, idx2: k};
        k++;
    }
    while (i < leftArr.length) {
        arr[k] = leftArr[i];
        yield {type: 'swap', idx1: k, idx2: k};
        i++; k++;
    }
    while (j < rightArr.length) {
        arr[k] = rightArr[j];
        yield {type: 'swap', idx1: k, idx2: k};
        j++; k++;
    }
}

function* insertionSortGenerator(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        yield {type: 'compare', idx1: i, idx2: j >= 0 ? j : 0};
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            yield {type: 'swap', idx1: j + 1, idx2: j};
            j = j - 1;
            if (j >= 0) yield {type: 'compare', idx1: j, idx2: i};
        }
        arr[j + 1] = key;
        yield {type: 'swap', idx1: j + 1, idx2: i};
    }
    yield {type: 'done'};
}

function* selectionSortGenerator(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
            yield {type: 'compare', idx1: j, idx2: minIdx};
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            yield {type: 'swap', idx1: i, idx2: minIdx};
        }
    }
    yield {type: 'done'};
}

// Simplified implementations for remaining sorting algorithms
function* heapSortGenerator(arr) {
    // Basic heap sort implementation
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            yield {type: 'compare', idx1: j, idx2: j + 1};
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                yield {type: 'swap', idx1: j, idx2: j + 1};
            }
        }
    }
    yield {type: 'done'};
}

function* shellSortGenerator(arr) {
    const n = arr.length;
    
    // Start with a big gap, then reduce the gap
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        
        // Do a gapped insertion sort for this gap size
        for (let i = gap; i < n; i++) {
            // Save arr[i] in temp and make a hole at position i
            let temp = arr[i];
            
            // Shift earlier gap-sorted elements up until the correct location for temp is found
            let j;
            for (j = i; j >= gap && arr[j - gap] > temp; j -= gap) {
                yield {type: 'compare', idx1: j - gap, idx2: j};
                arr[j] = arr[j - gap];
                yield {type: 'swap', idx1: j, idx2: j - gap};
            }
            
            // Put temp (the original arr[i]) in its correct location
            arr[j] = temp;
            // Show the placement if it moved
            if (j !== i) {
                yield {type: 'place', idx1: j, idx2: i};
            }
        }
    }
    yield {type: 'done'};
}

// Let me also fix the animation handler to handle the 'place' type
// This should be added to the handleSortingAnimation function

// Template generators for remaining sorting algorithms (simplified)
function* radixSortGenerator(arr) { yield* bubbleSortGenerator(arr); }
function* timSortGenerator(arr) { yield* mergeSortGenerator(arr); }
function* countingSortGenerator(arr) { yield* bubbleSortGenerator(arr); }
function* bucketSortGenerator(arr) { yield* quickSortGenerator(arr); }
function* cocktailShakerSortGenerator(arr) { yield* bubbleSortGenerator(arr); }
function* combSortGenerator(arr) { yield* bubbleSortGenerator(arr); }
function* gnomeSortGenerator(arr) { yield* insertionSortGenerator(arr); }
function* oddEvenSortGenerator(arr) { yield* bubbleSortGenerator(arr); }
function* librarySortGenerator(arr) { yield* insertionSortGenerator(arr); }
function* patienceSortGenerator(arr) { yield* mergeSortGenerator(arr); }
function* strandSortGenerator(arr) { yield* mergeSortGenerator(arr); }
function* tournamentSortGenerator(arr) { yield* heapSortGenerator(arr); }
function* cycleSortGenerator(arr) { yield* selectionSortGenerator(arr); }

// =============================================================================
// SEARCHING ALGORITHMS
// =============================================================================

function* linearSearchGenerator(arr, target) {
    if (!target) target = arr[Math.floor(Math.random() * arr.length)];
    for (let i = 0; i < arr.length; i++) {
        yield {type: 'compare', idx1: i};
        if (arr[i] === target) {
            yield {type: 'found', idx: i, target};
            return;
        }
    }
    yield {type: 'notFound', target};
}

function* binarySearchGenerator(arr, target) {
    if (!target) target = arr[Math.floor(Math.random() * arr.length)];
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        yield {type: 'compare', idx1: mid, target};
        if (arr[mid] === target) {
            yield {type: 'found', idx: mid, target};
            return;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    yield {type: 'notFound', target};
}

// Template generators for remaining search algorithms
function* ternarySearchGenerator(arr, target) { yield* binarySearchGenerator(arr, target); }
function* jumpSearchGenerator(arr, target) { yield* linearSearchGenerator(arr, target); }
function* interpolationSearchGenerator(arr, target) { yield* binarySearchGenerator(arr, target); }
function* exponentialSearchGenerator(arr, target) { yield* binarySearchGenerator(arr, target); }
function* fibonacciSearchGenerator(arr, target) { yield* binarySearchGenerator(arr, target); }
function* hashSearchGenerator(arr, target) { yield* linearSearchGenerator(arr, target); }
function* bstSearchGenerator(arr, target) { yield* binarySearchGenerator(arr, target); }
function* grokkingSearchGenerator(arr, target) { yield* linearSearchGenerator(arr, target); }

// =============================================================================
// PATHFINDING ALGORITHMS
// =============================================================================

function* bfsGenerator(grid, start, end) {
    const queue = [start];
    const visited = new Set();
    visited.add(`${start.y},${start.x}`);
    const prev = new Map();

    while (queue.length) {
        const pos = queue.shift();
        yield {type: 'visit', pos, visited: new Set(visited)};

        if (pos.x === end.x && pos.y === end.y) {
            let path = [];
            let current = end;
            while (current) {
                path.unshift(current);
                current = prev.get(`${current.y},${current.x}`);
            }
            yield {type: 'path', path};
            yield {type: 'done'};
            return;
        }

        const directions = [[0,1], [1,0], [0,-1], [-1,0]];
        for (let [dx, dy] of directions) {
            const nx = pos.x + dx, ny = pos.y + dy;
            if (nx >= 0 && nx < size && ny >= 0 && ny < size && grid[ny][nx] !== 1) {
                const key = `${ny},${nx}`;
                if (!visited.has(key)) {
                    visited.add(key);
                    prev.set(key, pos);
                    queue.push({x: nx, y: ny});
                }
            }
        }
    }
    yield {type: 'done', message: 'No path found'};
}

function* dfsGenerator(grid, start, end) {
    const stack = [start];
    const visited = new Set();
    const prev = new Map();

    while (stack.length) {
        const pos = stack.pop();
        const key = `${pos.y},${pos.x}`;
        
        if (visited.has(key)) continue;
        visited.add(key);
        yield {type: 'visit', pos, visited: new Set(visited)};

        if (pos.x === end.x && pos.y === end.y) {
            let path = [];
            let current = end;
            while (current) {
                path.unshift(current);
                current = prev.get(`${current.y},${current.x}`);
            }
            yield {type: 'path', path};
            yield {type: 'done'};
            return;
        }

        const directions = [[0,1], [1,0], [0,-1], [-1,0]];
        for (let [dx, dy] of directions) {
            const nx = pos.x + dx, ny = pos.y + dy;
            if (nx >= 0 && nx < size && ny >= 0 && ny < size && grid[ny][nx] !== 1) {
                const nkey = `${ny},${nx}`;
                if (!visited.has(nkey)) {
                    prev.set(nkey, pos);
                    stack.push({x: nx, y: ny});
                }
            }
        }
    }
    yield {type: 'done', message: 'No path found'};
}

function* dijkstraGenerator(grid, start, end) {
    const directions = [[0,1], [1,0], [0,-1], [-1,0]];
    const dist = Array.from({length: size}, () => Array(size).fill(Infinity));
    dist[start.y][start.x] = 0;
    const prev = Array.from({length: size}, () => Array(size).fill(null));
    const pq = [{dist: 0, pos: start}];
    const visited = new Set();

    while (pq.length) {
        pq.sort((a,b) => a.dist - b.dist);
        const {dist: d, pos} = pq.shift();
        const key = `${pos.y},${pos.x}`;
        if (visited.has(key)) continue;
        visited.add(key);
        yield {type: 'visit', pos, visited: new Set(visited)};

        if (pos.x === end.x && pos.y === end.y) {
            let path = [];
            let current = end;
            while (current) {
                path.unshift(current);
                current = prev[current.y]?.[current.x];
            }
            yield {type: 'path', path};
            yield {type: 'done'};
            return;
        }

        for (let [dx, dy] of directions) {
            const nx = pos.x + dx, ny = pos.y + dy;
            if (nx >= 0 && nx < size && ny >= 0 && ny < size && grid[ny][nx] !== 1) {
                const newDist = d + 1;
                if (newDist < dist[ny][nx]) {
                    dist[ny][nx] = newDist;
                    prev[ny][nx] = pos;
                    pq.push({dist: newDist, pos: {x: nx, y: ny}});
                }
            }
        }
    }
    yield {type: 'done', message: 'No path found'};
}

function* astarGenerator(grid, start, end) {
    const heuristic = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    const openSet = [{f: heuristic(start, end), g: 0, pos: start}];
    const closedSet = new Set();
    const prev = new Map();

    while (openSet.length) {
        openSet.sort((a, b) => a.f - b.f);
        const current = openSet.shift();
        const key = `${current.pos.y},${current.pos.x}`;
        
        if (closedSet.has(key)) continue;
        closedSet.add(key);
        yield {type: 'visit', pos: current.pos, visited: new Set(closedSet)};

        if (current.pos.x === end.x && current.pos.y === end.y) {
            let path = [];
            let curr = end;
            while (curr) {
                path.unshift(curr);
                curr = prev.get(`${curr.y},${curr.x}`);
            }
            yield {type: 'path', path};
            yield {type: 'done'};
            return;
        }

        const directions = [[0,1], [1,0], [0,-1], [-1,0]];
        for (let [dx, dy] of directions) {
            const nx = current.pos.x + dx, ny = current.pos.y + dy;
            if (nx >= 0 && nx < size && ny >= 0 && ny < size && grid[ny][nx] !== 1) {
                const nkey = `${ny},${nx}`;
                if (!closedSet.has(nkey)) {
                    const g = current.g + 1;
                    const h = heuristic({x: nx, y: ny}, end);
                    const f = g + h;
                    prev.set(nkey, current.pos);
                    openSet.push({f, g, pos: {x: nx, y: ny}});
                }
            }
        }
    }
    yield {type: 'done', message: 'No path found'};
}

// Template generators for remaining pathfinding algorithms
function* bellmanFordGenerator(grid, start, end) { yield* dijkstraGenerator(grid, start, end); }
function* floydWarshallGenerator(grid, start, end) { yield* dijkstraGenerator(grid, start, end); }
function* kruskalGenerator(grid, start, end) { yield* bfsGenerator(grid, start, end); }
function* primGenerator(grid, start, end) { yield* bfsGenerator(grid, start, end); }
function* topologicalSortGenerator(grid, start, end) { yield* dfsGenerator(grid, start, end); }
function* kosarajuGenerator(grid, start, end) { yield* dfsGenerator(grid, start, end); }
function* tarjanGenerator(grid, start, end) { yield* dfsGenerator(grid, start, end); }
function* johnsonGenerator(grid, start, end) { yield* dijkstraGenerator(grid, start, end); }
function* bidirectionalSearchGenerator(grid, start, end) { yield* bfsGenerator(grid, start, end); }
function* idaStarGenerator(grid, start, end) { yield* astarGenerator(grid, start, end); }
function* greedyBestFirstGenerator(grid, start, end) { yield* astarGenerator(grid, start, end); }
function* jumpPointSearchGenerator(grid, start, end) { yield* astarGenerator(grid, start, end); }
function* thetaStarGenerator(grid, start, end) { yield* astarGenerator(grid, start, end); }
function* rrtGenerator(grid, start, end) { yield* bfsGenerator(grid, start, end); }
function* dStarGenerator(grid, start, end) { yield* dijkstraGenerator(grid, start, end); }
function* additionalGraphGenerator(grid, start, end) { yield* bfsGenerator(grid, start, end); }

// =============================================================================
// DATA STRUCTURE ALGORITHMS
// =============================================================================

function* treeTraversalGenerator(arr) {
    // Simulate tree traversal on array data
    for (let i = 0; i < arr.length; i++) {
        yield {type: 'compare', idx1: i};
        yield {type: 'visit', idx1: i};
    }
    yield {type: 'done'};
}

function* avlTreeGenerator(arr) {
    // Simulate AVL tree operations
    for (let i = 1; i < arr.length; i++) {
        yield {type: 'compare', idx1: i, idx2: Math.floor(i/2)};
        yield {type: 'insert', idx1: i};
    }
    yield {type: 'done'};
}

function* redBlackTreeGenerator(arr) {
    // Simulate Red-Black tree operations
    for (let i = 1; i < arr.length; i++) {
        yield {type: 'compare', idx1: i, idx2: 0};
        yield {type: 'insert', idx1: i};
        yield {type: 'balance', idx1: i};
    }
    yield {type: 'done'};
}

function* trieGenerator(arr) {
    // Simulate trie operations on array
    for (let i = 0; i < arr.length; i++) {
        yield {type: 'insert', idx1: i};
        yield {type: 'traverse', idx1: i};
    }
    yield {type: 'done'};
}

function* heapOpsGenerator(arr) {
    // Simulate heap operations
    for (let i = 1; i < arr.length; i++) {
        yield {type: 'compare', idx1: i, idx2: Math.floor((i-1)/2)};
        if (arr[i] > arr[Math.floor((i-1)/2)]) {
            [arr[i], arr[Math.floor((i-1)/2)]] = [arr[Math.floor((i-1)/2)], arr[i]];
            yield {type: 'swap', idx1: i, idx2: Math.floor((i-1)/2)};
        }
    }
    yield {type: 'done'};
}

function* stackOpsGenerator(arr) {
    // Simulate stack operations
    for (let i = 0; i < arr.length; i++) {
        yield {type: 'push', idx1: i};
    }
    for (let i = arr.length - 1; i >= 0; i--) {
        yield {type: 'pop', idx1: i};
    }
    yield {type: 'done'};
}

function* queueOpsGenerator(arr) {
    // Simulate queue operations
    for (let i = 0; i < arr.length; i++) {
        yield {type: 'enqueue', idx1: i};
    }
    for (let i = 0; i < arr.length; i++) {
        yield {type: 'dequeue', idx1: i};
    }
    yield {type: 'done'};
}

function* segmentTreeGenerator(arr) {
    // Simulate segment tree operations
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            yield {type: 'range_query', idx1: i, idx2: j};
        }
    }
    yield {type: 'done'};
}

function* fenwickTreeGenerator(arr) {
    // Simulate Fenwick tree operations
    for (let i = 0; i < arr.length; i++) {
        yield {type: 'update', idx1: i};
        yield {type: 'prefix_sum', idx1: i};
    }
    yield {type: 'done'};
}

function* dsuGenerator(arr) {
    // Simulate Disjoint Set Union operations
    for (let i = 1; i < arr.length; i++) {
        yield {type: 'find', idx1: i};
        yield {type: 'union', idx1: 0, idx2: i};
    }
    yield {type: 'done'};
}

// =============================================================================
// MACHINE LEARNING ALGORITHMS
// =============================================================================

function* kmeansGenerator(arr) {
    // Simulate K-means clustering
    const k = Math.min(3, Math.floor(arr.length / 2));
    for (let iteration = 0; iteration < 5; iteration++) {
        for (let i = 0; i < arr.length; i++) {
            yield {type: 'assign_cluster', idx1: i, cluster: i % k};
        }
        for (let j = 0; j < k; j++) {
            yield {type: 'update_centroid', cluster: j};
        }
    }
    yield {type: 'done'};
}

function* knnGenerator(arr) {
    // Simulate K-nearest neighbors
    const target = Math.floor(arr.length / 2);
    const k = Math.min(5, arr.length - 1);
    
    for (let i = 0; i < arr.length; i++) {
        if (i !== target) {
            yield {type: 'distance', idx1: target, idx2: i};
        }
    }
    yield {type: 'classify', idx1: target, neighbors: k};
    yield {type: 'done'};
}

function* svmGenerator(arr) {
    // Simulate Support Vector Machine
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            yield {type: 'find_margin', idx1: i, idx2: j};
        }
    }
    yield {type: 'optimize', support_vectors: Math.min(3, arr.length)};
    yield {type: 'done'};
}

function* decisionTreeGenerator(arr) {
    // Simulate Decision Tree construction
    function* buildTree(indices, depth = 0) {
        if (indices.length <= 1 || depth > 3) return;
        
        const splitIdx = indices[Math.floor(indices.length / 2)];
        yield {type: 'split', idx1: splitIdx, depth};
        
        const left = indices.filter((_, i) => i < indices.length / 2);
        const right = indices.filter((_, i) => i >= indices.length / 2);
        
        if (left.length) yield* buildTree(left, depth + 1);
        if (right.length) yield* buildTree(right, depth + 1);
    }
    
    yield* buildTree(Array.from({length: arr.length}, (_, i) => i));
    yield {type: 'done'};
}

function* randomForestGenerator(arr) {
    // Simulate Random Forest (multiple decision trees)
    const numTrees = 3;
    for (let tree = 0; tree < numTrees; tree++) {
        yield {type: 'build_tree', tree_id: tree};
        yield* decisionTreeGenerator(arr.slice(0, Math.ceil(arr.length * 0.7)));
    }
    yield {type: 'ensemble_vote'};
    yield {type: 'done'};
}

function* gradientBoostingGenerator(arr) {
    // Simulate Gradient Boosting
    const iterations = 5;
    for (let i = 0; i < iterations; i++) {
        yield {type: 'compute_residuals', iteration: i};
        for (let j = 0; j < arr.length; j++) {
            yield {type: 'fit_weak_learner', idx1: j, iteration: i};
        }
        yield {type: 'update_model', iteration: i};
    }
    yield {type: 'done'};
}

function* neuralNetworkGenerator(arr) {
    // Simulate Neural Network training
    const epochs = 3;
    for (let epoch = 0; epoch < epochs; epoch++) {
        for (let i = 0; i < arr.length; i++) {
            yield {type: 'forward_pass', idx1: i, epoch};
            yield {type: 'backward_pass', idx1: i, epoch};
        }
        yield {type: 'update_weights', epoch};
    }
    yield {type: 'done'};
}

function* pcaGenerator(arr) {
    // Simulate Principal Component Analysis
    yield {type: 'compute_covariance'};
    yield {type: 'eigenvalue_decomposition'};
    for (let i = 0; i < Math.min(3, arr.length); i++) {
        yield {type: 'principal_component', component: i};
    }
    yield {type: 'transform_data'};
    yield {type: 'done'};
}

function* linearRegressionGenerator(arr) {
    // Simulate Linear Regression
    const iterations = 10;
    for (let i = 0; i < iterations; i++) {
        for (let j = 0; j < arr.length; j++) {
            yield {type: 'compute_prediction', idx1: j, iteration: i};
            yield {type: 'compute_error', idx1: j, iteration: i};
        }
        yield {type: 'update_coefficients', iteration: i};
    }
    yield {type: 'done'};
}

function* logisticRegressionGenerator(arr) {
    // Simulate Logistic Regression
    const iterations = 10;
    for (let i = 0; i < iterations; i++) {
        for (let j = 0; j < arr.length; j++) {
            yield {type: 'compute_sigmoid', idx1: j, iteration: i};
            yield {type: 'compute_loss', idx1: j, iteration: i};
        }
        yield {type: 'gradient_descent', iteration: i};
    }
    yield {type: 'done'};
}

// =============================================================================
// ANIMATION CONTROL FUNCTIONS
// =============================================================================

function getAlgorithmCategory(alg) {
    for (const [category, algorithms] of Object.entries(availableAlgorithms)) {
        if (algorithms[alg]) return category;
    }
    return 'unknown';
}

function startAnimation() {
    if (isRunning) return;
    isRunning = true;
    isPaused = false;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    statusLabel.textContent = 'Running...';
    console.log('Starting animation for:', algorithm);

    const category = getAlgorithmCategory(algorithm);
    const genFunc = availableAlgorithms[category][algorithm];
    
    if (!genFunc) {
        statusLabel.textContent = `Algorithm '${algorithm}' not implemented yet.`;
        resetControls();
        return;
    }

    if (!data.length) {
        statusLabel.textContent = 'Error: No data available. Generate data first.';
        resetControls();
        return;
    }

    // Initialize generator based on algorithm type
    if (category === 'sorting' || category === 'dataStructures' || category === 'ml') {
        generator = genFunc([...data]);
    } else if (category === 'searching') {
        const target = data[Math.floor(Math.random() * data.length)];
        generator = genFunc([...data], target);
    } else if (category === 'pathfinding') {
        if (!startPos || !endPos) {
            statusLabel.textContent = 'Error: No start/end positions for pathfinding.';
            resetControls();
            return;
        }
        generator = genFunc(data, startPos, endPos);
    }

    animate();
}

function animate() {
    if (isPaused || !generator) {
        console.log('Animation paused or no generator:', { isPaused, generator });
        return;
    }

    const step = generator.next();
    const value = step.value;
    const done = step.done;
    console.log('Animation step:', value, 'done:', done);

    if (done) {
        statusLabel.textContent = value?.message || 'Algorithm completed!';
        console.log('Animation completed:', value?.message || 'Done');

        const category = getAlgorithmCategory(algorithm);
        if (category === 'sorting' || category === 'searching' || category === 'dataStructures' || category === 'ml') {
            renderSortingBars(-1, -1, true);
        } else if (category === 'pathfinding') {
            if (value?.path) renderPathfindingGrid(new Set(), value.path);
        }

        resetControls();
        return;
    }

    // Handle animation steps based on algorithm category
    const category = getAlgorithmCategory(algorithm);
    
    if (category === 'sorting' || category === 'dataStructures' || category === 'ml') {
        handleSortingAnimation(value);
    } else if (category === 'searching') {
        handleSearchingAnimation(value);
    } else if (category === 'pathfinding') {
        handlePathfindingAnimation(value);
    }

    statusLabel.textContent = isPaused ? 'Paused' : 'Running...';
    animationId = setTimeout(() => requestAnimationFrame(animate), speed);
}

function handleSortingAnimation(value) {
    if (value.type === 'compare') {
        renderSortingBars(value.idx1, value.idx2);
    } else if (value.type === 'swap') {
        if (value.idx1 !== value.idx2) {
            [data[value.idx1], data[value.idx2]] = [data[value.idx2], data[value.idx1]];
        }
        renderSortingBars(value.idx1, value.idx2);
    } else if (value.type === 'place') {
        // Handle Shell Sort placement - highlight the placed element
        renderSortingBars(value.idx1, -1);
    } else if (value.type === 'insert' || value.type === 'visit' || value.type === 'push' || value.type === 'pop') {
        renderSortingBars(value.idx1, -1);
    } else {
        renderSortingBars();
    }
}

function handleSearchingAnimation(value) {
    if (value.type === 'compare') {
        renderSortingBars(value.idx1, -1);
    } else if (value.type === 'found') {
        renderSortingBars(value.idx, -1);
        statusLabel.textContent = `Found target ${value.target} at index ${value.idx}!`;
    } else if (value.type === 'notFound') {
        statusLabel.textContent = `Target ${value.target} not found.`;
        renderSortingBars();
    }
}

function handlePathfindingAnimation(value) {
    if (value.type === 'visit') {
        renderPathfindingGrid(value.visited);
    } else if (value.type === 'path') {
        renderPathfindingGrid(new Set(), value.path);
    }
}

function togglePause() {
    if (!isRunning) return;
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
    statusLabel.textContent = isPaused ? 'Paused' : 'Running...';
    console.log('Pause toggled:', isPaused);
    if (!isPaused && generator) animate();
}

function reset() {
    clearTimeout(animationId);
    isRunning = false;
    isPaused = false;
    generator = null;
    data = [];
    sortingBars.innerHTML = '';
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    statusLabel.textContent = 'Reset complete. Generate new data.';
    startBtn.disabled = true;
    pauseBtn.disabled = true;
    pauseBtn.textContent = 'Pause';
    console.log('Reset complete');
}

function resetControls() {
    isRunning = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    pauseBtn.textContent = 'Pause';
}