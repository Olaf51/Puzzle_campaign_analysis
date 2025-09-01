// Campaign data
const campaignData = {
  campaigns: [
    {
      id: 1,
      date: "2025-01-02",
      day: 2,
      title: "New Year Resolution Puzzle Focus",
      type: "Educational/Content",
      time: "2:00 PM EST",
      subject: "New Year, New Puzzle Goals 🧩✨",
      audience: "Full subscriber list (~190K)",
      strategy: "Mental health benefits of puzzling, resolution theme",
      expected: "47% open, 2.5% click, 0.25% order",
      sms: false,
      color: "#10B981"
    },
    {
      id: 2,
      date: "2025-01-03",
      day: 3,
      title: "National Puzzle Month Kickoff + Product Preview",
      type: "New Product",
      time: "2:30 PM EST",
      subject: "🎉 National Puzzle Month Starts NOW!",
      audience: "Full list + SMS to engaged segment (60K SMS)",
      strategy: "3-4 new puzzle releases, National Puzzle Month celebration",
      expected: "50% open, 5.5% click, 0.45% order",
      sms: true,
      color: "#3B82F6"
    },
    {
      id: 3,
      date: "2025-01-06",
      day: 6,
      title: "Rewards Program Double Points",
      type: "Customer Engagement",
      time: "2:00 PM EST",
      subject: "Double Your Puzzle Pieces This Month!",
      audience: "Rewards members + high-value customers (75K)",
      strategy: "Exclusive January double points, VIP puzzle access",
      expected: "52% open, 8% click, 1.0% order",
      sms: false,
      color: "#8B5CF6"
    },
    {
      id: 4,
      date: "2025-01-08",
      day: 8,
      title: "Community Image Survey - Spring Previews",
      type: "Educational/Content",
      time: "3:00 PM EST",
      subject: "Help Us Pick Spring 2025 Puzzles!",
      audience: "Engaged subscribers (150K)",
      strategy: "Community involvement, upcoming seasonal themes",
      expected: "45% open, 15% click, 0.20% order",
      sms: false,
      color: "#10B981"
    },
    {
      id: 5,
      date: "2025-01-10",
      day: 10,
      title: "Back in Stock Alert + Promotional Pricing",
      type: "Inventory + Promotional",
      time: "2:00 PM EST",
      subject: "🚨 Holiday Favorites: Back & 20% Off!",
      audience: "Previous holiday campaign clickers (50K) + SMS (25K)",
      strategy: "Returned inventory with promotional pricing",
      expected: "48% open, 4% click, 0.40% order",
      sms: true,
      color: "#F59E0B"
    },
    {
      id: 6,
      date: "2025-01-13",
      day: 13,
      title: "Buy 3 Get 1 Free Promotion",
      type: "Promotional",
      time: "2:15 PM EST",
      subject: "National Puzzle Month: B3G1 FREE! 🤩",
      audience: "Full list + SMS to previous buyers (80K SMS)",
      strategy: "Limited-time B3G1 offer, puzzle bundle recommendations",
      expected: "46% open, 3.2% click, 0.50% order",
      sms: true,
      color: "#EF4444"
    },
    {
      id: 7,
      date: "2025-01-15",
      day: 15,
      title: "Artist of the Month Feature",
      type: "Educational/Content",
      time: "2:30 PM EST",
      subject: "Meet January's Featured Artist 🎨",
      audience: "Content-engaged segment (120K)",
      strategy: "Artist spotlight, behind-the-scenes content",
      expected: "46% open, 4.5% click, 0.18% order",
      sms: false,
      color: "#10B981"
    },
    {
      id: 8,
      date: "2025-01-17",
      day: 17,
      title: "Winter Collection Launch",
      type: "New Product",
      time: "2:00 PM EST",
      subject: "❄️ NEW: 5 Winter Wonderland Puzzles!",
      audience: "Full list + SMS to new product enthusiasts (70K SMS)",
      strategy: "Winter-themed collection, seasonal appeal",
      expected: "48% open, 6% click, 0.45% order",
      sms: true,
      color: "#3B82F6"
    },
    {
      id: 9,
      date: "2025-01-20",
      day: 20,
      title: "Free Shipping Week Launch",
      type: "Promotional",
      time: "2:00 PM EST",
      subject: "Free Shipping Week Starts NOW! 📦",
      audience: "Full subscriber list (190K)",
      strategy: "Free shipping threshold promotion, accessibility focus",
      expected: "45% open, 3.5% click, 0.40% order",
      sms: false,
      color: "#EF4444"
    },
    {
      id: 10,
      date: "2025-01-21",
      day: 21,
      title: "Puzzle Accessories Spotlight",
      type: "Customer Engagement",
      time: "3:00 PM EST",
      subject: "Complete Your Puzzle Experience ✨",
      audience: "Recent puzzle buyers (100K)",
      strategy: "Frames, glue, sorting accessories, storage solutions",
      expected: "47% open, 2% click, 0.25% order",
      sms: false,
      color: "#8B5CF6"
    },
    {
      id: 11,
      date: "2025-01-24",
      day: 24,
      title: "Free Shipping Final Call",
      type: "Promotional",
      time: "1:30 PM EST",
      subject: "⏰ Final Days: Free Shipping Ends Sunday!",
      audience: "Non-openers from Monday + SMS cart abandoners (60K SMS)",
      strategy: "Urgency-driven, shipping deadline emphasis",
      expected: "44% open, 2.5% click, 0.35% order",
      sms: true,
      color: "#EF4444"
    },
    {
      id: 12,
      date: "2025-01-28",
      day: 28,
      title: "January Clearance Event",
      type: "Promotional",
      time: "2:15 PM EST",
      subject: "🔥 January Clearance: Up to 40% OFF!",
      audience: "Full list + SMS to price-sensitive segment (85K SMS)",
      strategy: "End-of-month inventory clearance, tiered discounts",
      expected: "47% open, 5.5% click, 0.65% order",
      sms: true,
      color: "#EF4444"
    },
    {
      id: 13,
      date: "2025-01-30",
      day: 30,
      title: "February Preview & Month Wrap-up",
      type: "Educational/Content",
      time: "2:30 PM EST",
      subject: "Thanks for an Amazing Puzzle Month! 🙏",
      audience: "January engaged subscribers (130K)",
      strategy: "National Puzzle Month recap, February theme preview",
      expected: "48% open, 3% click, 0.20% order",
      sms: false,
      color: "#10B981"
    }
  ]
};

// DOM Elements
let calendarGrid;
let modal;
let modalBackdrop;
let closeModalBtn;
let tooltip;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  calendarGrid = document.querySelector('.calendar-grid');
  modal = document.getElementById('campaignModal');
  modalBackdrop = modal.querySelector('.modal-backdrop');
  closeModalBtn = document.getElementById('closeModal');
  tooltip = document.getElementById('tooltip');

  // Generate calendar
  generateCalendar();

  // Setup event listeners
  setupEventListeners();
});

// Generate the calendar grid
function generateCalendar() {
  const year = 2025;
  const month = 0; // January (0-based)
  
  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();
  
  // Get previous month's last days
  const prevMonth = new Date(year, month, 0);
  const daysInPrevMonth = prevMonth.getDate();
  
  // Clear existing calendar days (keep headers)
  const existingDays = calendarGrid.querySelectorAll('.calendar-day');
  existingDays.forEach(day => day.remove());
  
  // Generate calendar days
  const totalCells = 42; // 6 rows × 7 days
  
  for (let i = 0; i < totalCells; i++) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    
    let dayNumber;
    let isCurrentMonth = false;
    
    if (i < startingDayOfWeek) {
      // Previous month days
      dayNumber = daysInPrevMonth - startingDayOfWeek + i + 1;
      dayElement.classList.add('other-month');
    } else if (i >= startingDayOfWeek + daysInMonth) {
      // Next month days
      dayNumber = i - startingDayOfWeek - daysInMonth + 1;
      dayElement.classList.add('other-month');
    } else {
      // Current month days
      dayNumber = i - startingDayOfWeek + 1;
      isCurrentMonth = true;
    }
    
    // Add day number
    const dayNumberElement = document.createElement('div');
    dayNumberElement.className = 'calendar-day-number';
    dayNumberElement.textContent = dayNumber;
    dayElement.appendChild(dayNumberElement);
    
    // Check if this day has a campaign
    if (isCurrentMonth) {
      const campaign = campaignData.campaigns.find(c => c.day === dayNumber);
      if (campaign) {
        addCampaignToDay(dayElement, campaign);
      }
    }
    
    calendarGrid.appendChild(dayElement);
  }
}

// Add campaign information to a calendar day
function addCampaignToDay(dayElement, campaign) {
  dayElement.classList.add('campaign-day');
  
  // Add campaign type class
  const typeClass = getCampaignTypeClass(campaign.type);
  dayElement.classList.add(typeClass);
  
  // Add campaign indicator dot
  const indicator = document.createElement('div');
  indicator.className = 'campaign-indicator';
  indicator.style.backgroundColor = campaign.color;
  dayElement.appendChild(indicator);
  
  // Add campaign title
  const title = document.createElement('div');
  title.className = 'campaign-title';
  title.textContent = campaign.title;
  dayElement.appendChild(title);
  
  // Add campaign time
  const time = document.createElement('div');
  time.className = 'campaign-time';
  time.textContent = campaign.time;
  dayElement.appendChild(time);
  
  // Add SMS badge if applicable
  if (campaign.sms) {
    const smsBadge = document.createElement('div');
    smsBadge.className = 'sms-badge';
    smsBadge.textContent = '📱 SMS';
    dayElement.appendChild(smsBadge);
  }
  
  // Store campaign data for modal - this is critical for the click handler
  dayElement.setAttribute('data-campaign-id', campaign.id.toString());
  
  // Make sure the element is clickable
  dayElement.style.cursor = 'pointer';
}

// Get CSS class for campaign type
function getCampaignTypeClass(type) {
  if (type.includes('Promotional')) return 'promotional';
  if (type.includes('New Product')) return 'new-product';
  if (type.includes('Educational') || type.includes('Content')) return 'educational';
  if (type.includes('Engagement')) return 'engagement';
  return 'educational';
}

// Setup event listeners
function setupEventListeners() {
  // Calendar day clicks for modal - Fixed event delegation
  calendarGrid.addEventListener('click', function(e) {
    // Find the campaign day element
    let dayElement = e.target;
    
    // Traverse up to find the campaign-day element
    while (dayElement && !dayElement.classList.contains('campaign-day')) {
      dayElement = dayElement.parentElement;
      // Prevent infinite loop
      if (dayElement === calendarGrid) {
        dayElement = null;
        break;
      }
    }
    
    if (dayElement && dayElement.hasAttribute('data-campaign-id')) {
      const campaignId = parseInt(dayElement.getAttribute('data-campaign-id'));
      const campaign = campaignData.campaigns.find(c => c.id === campaignId);
      if (campaign) {
        console.log('Opening modal for campaign:', campaign.title); // Debug log
        showModal(campaign);
      }
    }
  });
  
  // Calendar day hover for tooltip
  calendarGrid.addEventListener('mouseover', function(e) {
    let dayElement = e.target;
    
    // Traverse up to find the campaign-day element
    while (dayElement && !dayElement.classList.contains('campaign-day')) {
      dayElement = dayElement.parentElement;
      if (dayElement === calendarGrid) {
        dayElement = null;
        break;
      }
    }
    
    if (dayElement && dayElement.hasAttribute('data-campaign-id')) {
      const campaignId = parseInt(dayElement.getAttribute('data-campaign-id'));
      const campaign = campaignData.campaigns.find(c => c.id === campaignId);
      if (campaign) {
        showTooltip(e, campaign);
      }
    }
  });
  
  calendarGrid.addEventListener('mouseout', function(e) {
    const dayElement = e.target.closest('.campaign-day');
    if (dayElement) {
      hideTooltip();
    }
  });
  
  calendarGrid.addEventListener('mousemove', function(e) {
    const dayElement = e.target.closest('.campaign-day');
    if (dayElement && !tooltip.classList.contains('hidden')) {
      updateTooltipPosition(e);
    }
  });
  
  // Modal close events
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      hideModal();
    });
  }
  
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function(e) {
      if (e.target === modalBackdrop) {
        hideModal();
      }
    });
  }
  
  // Escape key to close modal
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      hideModal();
    }
  });
}

// Show campaign modal - Fixed implementation
function showModal(campaign) {
  console.log('showModal called with campaign:', campaign.title); // Debug log
  
  if (!modal) {
    console.error('Modal element not found');
    return;
  }
  
  const modalTitle = document.getElementById('modalTitle');
  const modalDateTime = document.getElementById('modalDateTime');
  const modalType = document.getElementById('modalType');
  const modalSubject = document.getElementById('modalSubject');
  const modalAudience = document.getElementById('modalAudience');
  const modalStrategy = document.getElementById('modalStrategy');
  const modalExpected = document.getElementById('modalExpected');
  const smsInfo = document.getElementById('smsInfo');
  
  // Populate modal content
  if (modalTitle) modalTitle.textContent = campaign.title;
  if (modalDateTime) modalDateTime.textContent = `${campaign.date} at ${campaign.time}`;
  if (modalType) modalType.textContent = campaign.type;
  if (modalSubject) modalSubject.textContent = campaign.subject;
  if (modalAudience) modalAudience.textContent = campaign.audience;
  if (modalStrategy) modalStrategy.textContent = campaign.strategy;
  if (modalExpected) modalExpected.textContent = campaign.expected;
  
  // Show/hide SMS info
  if (smsInfo) {
    if (campaign.sms) {
      smsInfo.classList.remove('hidden');
    } else {
      smsInfo.classList.add('hidden');
    }
  }
  
  // Show modal
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  
  console.log('Modal should now be visible'); // Debug log
}

// Hide campaign modal
function hideModal() {
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Show tooltip
function showTooltip(event, campaign) {
  if (!tooltip) return;
  
  const tooltipTitle = tooltip.querySelector('.tooltip-title');
  const tooltipTime = tooltip.querySelector('.tooltip-time');
  const tooltipType = tooltip.querySelector('.tooltip-type');
  
  if (tooltipTitle) tooltipTitle.textContent = campaign.title;
  if (tooltipTime) tooltipTime.textContent = campaign.time;
  if (tooltipType) tooltipType.textContent = campaign.type;
  
  tooltip.classList.remove('hidden');
  updateTooltipPosition(event);
}

// Hide tooltip
function hideTooltip() {
  if (tooltip) {
    tooltip.classList.add('hidden');
  }
}

// Update tooltip position
function updateTooltipPosition(event) {
  if (!tooltip) return;
  
  const tooltipRect = tooltip.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  
  let left = event.pageX + 15;
  let top = event.pageY - 15;
  
  // Adjust if tooltip would go off-screen
  if (left + tooltipRect.width > viewportWidth) {
    left = event.pageX - tooltipRect.width - 15;
  }
  
  if (top - tooltipRect.height < 0) {
    top = event.pageY + 15;
  }
  
  tooltip.style.left = left + 'px';
  tooltip.style.top = top + 'px';
}

// Utility functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Animation helpers
function fadeIn(element, duration = 250) {
  element.style.opacity = '0';
  element.style.display = 'block';
  
  let start = performance.now();
  
  function animate(time) {
    let progress = (time - start) / duration;
    if (progress > 1) progress = 1;
    
    element.style.opacity = progress;
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }
  
  requestAnimationFrame(animate);
}

function fadeOut(element, duration = 250) {
  let start = performance.now();
  let startOpacity = parseFloat(getComputedStyle(element).opacity);
  
  function animate(time) {
    let progress = (time - start) / duration;
    if (progress > 1) progress = 1;
    
    element.style.opacity = startOpacity * (1 - progress);
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      element.style.display = 'none';
    }
  }
  
  requestAnimationFrame(animate);
}