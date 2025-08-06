// Application data for three experimental groups
const testData = {
  "group1": {
    "name": "舊拉桿+1st批膠片",
    "peak_torque_max": 10,
    "peak_torque_min": 8,
    "peak_torque_mean": 8.75,
    "peak_torque_std": 0.72,
    "break_rate": 45,
    "broken_count": 9,
    "samples": {
      "S1": {"peak_torque": 9, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S2": {"peak_torque": 9, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S3": {"peak_torque": 8, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S4": {"peak_torque": 9, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S5": {"peak_torque": 8, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S6": {"peak_torque": 9, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S7": {"peak_torque": 10, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S8": {"peak_torque": 10, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S9": {"peak_torque": 8, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S10": {"peak_torque": 9, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S11": {"peak_torque": 8, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S12": {"peak_torque": 8, "peak_rotation": 14.5, "failure_mode": "膠片斷裂"},
      "S13": {"peak_torque": 8, "peak_rotation": 13.0, "failure_mode": "膠片斷裂"},
      "S14": {"peak_torque": 9, "peak_rotation": 14.0, "failure_mode": "膠片斷裂"},
      "S15": {"peak_torque": 9, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S16": {"peak_torque": 9, "peak_rotation": 14.0, "failure_mode": "膠片斷裂"},
      "S17": {"peak_torque": 9, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S18": {"peak_torque": 8, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S19": {"peak_torque": 10, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S20": {"peak_torque": 8, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"}
    },
    "sample_count": 20
  },
  "group2": {
    "name": "舊拉桿+2nd批膠片",
    "peak_torque_max": 9,
    "peak_torque_min": 5,
    "peak_torque_mean": 6.70,
    "peak_torque_std": 1.26,
    "break_rate": 75,
    "broken_count": 15,
    "samples": {
      "S1": {"peak_torque": 6, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S2": {"peak_torque": 8, "peak_rotation": 13.5, "failure_mode": "膠片斷裂"},
      "S3": {"peak_torque": 9, "peak_rotation": 15.0, "failure_mode": "膠片斷裂"},
      "S4": {"peak_torque": 9, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S5": {"peak_torque": 6, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S6": {"peak_torque": 5, "peak_rotation": 10.5, "failure_mode": "膠片斷裂"},
      "S7": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S8": {"peak_torque": 6, "peak_rotation": 10.5, "failure_mode": "膠片斷裂"},
      "S9": {"peak_torque": 6, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S10": {"peak_torque": 8, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S11": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S12": {"peak_torque": 8, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S13": {"peak_torque": 8, "peak_rotation": 18.0, "failure_mode": "拉桿滑牙"},
      "S14": {"peak_torque": 6, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S15": {"peak_torque": 8, "peak_rotation": 14.0, "failure_mode": "膠片斷裂"},
      "S16": {"peak_torque": 6, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S17": {"peak_torque": 6, "peak_rotation": 13.5, "failure_mode": "膠片斷裂"},
      "S18": {"peak_torque": 5, "peak_rotation": 10.5, "failure_mode": "膠片斷裂"},
      "S19": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S20": {"peak_torque": 6, "peak_rotation": 14.5, "failure_mode": "膠片斷裂"}
    },
    "sample_count": 20
  },
  "group3": {
    "name": "新拉桿+2nd批膠片",
    "peak_torque_max": 7,
    "peak_torque_min": 5,
    "peak_torque_mean": 5.95,
    "peak_torque_std": 0.51,
    "break_rate": 100,
    "broken_count": 20,
    "samples": {
      "S1": {"peak_torque": 7, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S2": {"peak_torque": 6, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S3": {"peak_torque": 6, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S4": {"peak_torque": 6, "peak_rotation": 10.0, "failure_mode": "膠片斷裂"},
      "S5": {"peak_torque": 6, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S6": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S7": {"peak_torque": 7, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S8": {"peak_torque": 5, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S9": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S10": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S11": {"peak_torque": 6, "peak_rotation": 13.0, "failure_mode": "膠片斷裂"},
      "S12": {"peak_torque": 5, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S13": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S14": {"peak_torque": 6, "peak_rotation": 9.5, "failure_mode": "膠片斷裂"},
      "S15": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S16": {"peak_torque": 6, "peak_rotation": 14.5, "failure_mode": "膠片斷裂"},
      "S17": {"peak_torque": 6, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S18": {"peak_torque": 6, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S19": {"peak_torque": 5, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S20": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"}
    },
    "sample_count": 20
  },
  "analysis": {
    "film_batch_effect": 2.05,
    "film_batch_percentage": 23.4,
    "rod_design_effect": 0.75,
    "rod_design_percentage": 11.2
  }
};

// DOM Elements
let navToggle, navLinks, group1SamplesTable, group2SamplesTable, group3SamplesTable;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  navToggle = document.getElementById('navToggle');
  navLinks = document.querySelector('.nav-links');
  group1SamplesTable = document.getElementById('group1Samples');
  group2SamplesTable = document.getElementById('group2Samples');
  group3SamplesTable = document.getElementById('group3Samples');
  
  // Initialize functionality
  setupNavigation();
  populateSampleTables();
  setupSmoothScrolling();
  setupActiveNavHighlight();
  
  console.log('Three-group torque analysis application initialized successfully');
});

// Navigation toggle for mobile
function setupNavigation() {
  if (!navToggle || !navLinks) {
    console.warn('Navigation elements not found');
    return;
  }
  
  navToggle.addEventListener('click', function(e) {
    e.preventDefault();
    navLinks.classList.toggle('active');
    console.log('Mobile navigation toggled');
  });

  // Close navigation when clicking outside
  document.addEventListener('click', function(event) {
    if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
      navLinks.classList.remove('active');
    }
  });

  // Close navigation when clicking on a link
  const navLinkItems = navLinks.querySelectorAll('a');
  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Populate sample data tables for all three groups
function populateSampleTables() {
  if (!group1SamplesTable || !group2SamplesTable || !group3SamplesTable) {
    console.warn('Sample table elements not found');
    return;
  }
  
  // Clear existing content
  group1SamplesTable.innerHTML = '';
  group2SamplesTable.innerHTML = '';
  group3SamplesTable.innerHTML = '';
  
  // Populate group 1 table (舊拉桿+1st批膠片)
  Object.entries(testData.group1.samples).forEach(([sampleId, data]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${sampleId}</td>
      <td>${data.peak_torque.toFixed(2)}</td>
      <td>${data.peak_rotation.toFixed(1)}</td>
      <td>${data.failure_mode}</td>
    `;
    group1SamplesTable.appendChild(row);
  });
  
  // Populate group 2 table (舊拉桿+2nd批膠片)
  Object.entries(testData.group2.samples).forEach(([sampleId, data]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${sampleId}</td>
      <td>${data.peak_torque.toFixed(2)}</td>
      <td>${data.peak_rotation.toFixed(1)}</td>
      <td>${data.failure_mode}</td>
    `;
    group2SamplesTable.appendChild(row);
  });
  
  // Populate group 3 table (新拉桿+2nd批膠片)
  Object.entries(testData.group3.samples).forEach(([sampleId, data]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${sampleId}</td>
      <td>${data.peak_torque.toFixed(2)}</td>
      <td>${data.peak_rotation.toFixed(1)}</td>
      <td>${data.failure_mode}</td>
    `;
    group3SamplesTable.appendChild(row);
  });
  
  // Add container classes for styling
  const group1Container = group1SamplesTable.closest('.samples-container');
  const group2Container = group2SamplesTable.closest('.samples-container');
  const group3Container = group3SamplesTable.closest('.samples-container');
  
  if (group1Container) group1Container.classList.add('group1-samples');
  if (group2Container) group2Container.classList.add('group2-samples');
  if (group3Container) group3Container.classList.add('group3-samples');
  
  console.log(`Populated samples: Group1(${Object.keys(testData.group1.samples).length}), Group2(${Object.keys(testData.group2.samples).length}), Group3(${Object.keys(testData.group3.samples).length})`);
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
  const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');
  
  if (navLinkItems.length === 0) {
    console.warn('No navigation links found for smooth scrolling');
    return;
  }
  
  navLinkItems.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const navMenuElement = document.querySelector('.nav-menu');
        const navHeight = navMenuElement ? navMenuElement.offsetHeight : 0;
        const targetPosition = targetSection.offsetTop - navHeight - 20;
        
        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: 'smooth'
        });
        
        console.log(`Scrolling to section: ${targetId}`);
      } else {
        console.warn(`Target section not found: ${targetId}`);
      }
    });
  });
  
  console.log(`Setup smooth scrolling for ${navLinkItems.length} navigation links`);
}

// Highlight active navigation item based on scroll position
function setupActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');
  
  if (sections.length === 0 || navLinkItems.length === 0) {
    console.warn('Sections or navigation links not found for active highlighting');
    return;
  }
  
  function updateActiveNav() {
    const scrollPosition = window.scrollY + 150; // Offset for better detection
    
    let activeSection = null;
    
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        activeSection = sectionId;
      }
    });
    
    // Update navigation highlighting
    navLinkItems.forEach(link => {
      link.classList.remove('active');
      const linkHref = link.getAttribute('href').substring(1); // Remove #
      if (linkHref === activeSection) {
        link.classList.add('active');
      }
    });
  }
  
  // Listen for scroll events with throttling
  let scrollTimeout;
  window.addEventListener('scroll', function() {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(updateActiveNav, 10);
  });
  
  // Initial call
  setTimeout(updateActiveNav, 100);
  
  console.log(`Setup active navigation highlighting for ${sections.length} sections`);
}

// Utility functions for data analysis
function calculateStatistics(data) {
  const n = data.length;
  const mean = data.reduce((sum, value) => sum + value, 0) / n;
  const variance = data.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / n;
  const standardDeviation = Math.sqrt(variance);
  const min = Math.min(...data);
  const max = Math.max(...data);
  
  return {
    count: n,
    mean: mean,
    standardDeviation: standardDeviation,
    min: min,
    max: max,
    variance: variance
  };
}

// Performance analytics for three groups
function getPerformanceMetrics() {
  const group1 = testData.group1;
  const group2 = testData.group2;
  const group3 = testData.group3;
  const analysis = testData.analysis;
  
  return {
    // Film batch effect (Group1 to Group2 comparison)
    filmBatchEffect: analysis.film_batch_effect,
    filmBatchPercentage: analysis.film_batch_percentage,
    
    // Rod design effect (Group2 to Group3 comparison)
    rodDesignEffect: analysis.rod_design_effect,
    rodDesignPercentage: analysis.rod_design_percentage,
    
    // Overall performance comparison
    group1ToGroup2Diff: (group2.peak_torque_mean - group1.peak_torque_mean).toFixed(2),
    group2ToGroup3Diff: (group3.peak_torque_mean - group2.peak_torque_mean).toFixed(2),
    group1ToGroup3Diff: (group3.peak_torque_mean - group1.peak_torque_mean).toFixed(2),
    
    // Stability improvements
    group1Stability: group1.peak_torque_std,
    group2Stability: group2.peak_torque_std,
    group3Stability: group3.peak_torque_std,
    
    // Break rate analysis
    group1BreakRate: group1.break_rate,
    group2BreakRate: group2.break_rate,
    group3BreakRate: group3.break_rate
  };
}

// Component analysis functions
function analyzeFilmBatchEffect() {
  // Compare Group 1 (舊拉桿+1st批膠片) vs Group 2 (舊拉桿+2nd批膠片)
  const group1Mean = testData.group1.peak_torque_mean;
  const group2Mean = testData.group2.peak_torque_mean;
  
  const difference = group1Mean - group2Mean;
  const percentage = (difference / group1Mean) * 100;
  
  return {
    difference: difference.toFixed(2),
    percentage: percentage.toFixed(1),
    impact: 'major'  // Film batch has major impact
  };
}

function analyzeRodDesignEffect() {
  // Compare Group 2 (舊拉桿+2nd批膠片) vs Group 3 (新拉桿+2nd批膠片)
  const group2Mean = testData.group2.peak_torque_mean;
  const group3Mean = testData.group3.peak_torque_mean;
  
  const difference = group2Mean - group3Mean;
  const percentage = (difference / group2Mean) * 100;
  
  return {
    difference: difference.toFixed(2),
    percentage: percentage.toFixed(1),
    impact: 'minor'  // Rod design has minor impact compared to film batch
  };
}

// Failure mode analysis
function analyzeFailureModes() {
  const group1Modes = Object.values(testData.group1.samples).map(s => s.failure_mode);
  const group2Modes = Object.values(testData.group2.samples).map(s => s.failure_mode);
  const group3Modes = Object.values(testData.group3.samples).map(s => s.failure_mode);
  
  function countModes(modes) {
    const counts = {};
    modes.forEach(mode => {
      counts[mode] = (counts[mode] || 0) + 1;
    });
    return counts;
  }
  
  return {
    group1: countModes(group1Modes),
    group2: countModes(group2Modes),
    group3: countModes(group3Modes)
  };
}

// Export functions for potential future use
window.testAnalysis = {
  data: testData,
  calculateStatistics: calculateStatistics,
  getPerformanceMetrics: getPerformanceMetrics,
  analyzeFilmBatchEffect: analyzeFilmBatchEffect,
  analyzeRodDesignEffect: analyzeRodDesignEffect,
  analyzeFailureModes: analyzeFailureModes
};

// Log analysis results for debugging
console.log('Film Batch Effect Analysis:', analyzeFilmBatchEffect());
console.log('Rod Design Effect Analysis:', analyzeRodDesignEffect());
console.log('Failure Mode Analysis:', analyzeFailureModes());
console.log('Performance Metrics:', getPerformanceMetrics());