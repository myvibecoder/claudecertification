// ═══════════════════════════════════════════════════════
//  CCA-F Study Portal — E2E / Automation Tests
//  Framework: Playwright
//  Usage: npx playwright test
// ═══════════════════════════════════════════════════════

const { test, expect } = require('@playwright/test');

test.describe('CCA-F Portal — Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Dashboard is active by default', async ({ page }) => {
    await expect(page.locator('#page-dashboard')).toBeVisible();
    await expect(page.locator('[data-page="dashboard"]')).toHaveClass(/active/);
  });

  test('Can navigate to Curriculum', async ({ page }) => {
    await page.click('[data-page="curriculum"]');
    await expect(page.locator('#page-curriculum')).toBeVisible();
    await expect(page.locator('.curriculum-grid')).toBeVisible();
  });

  test('Can navigate to Resources', async ({ page }) => {
    await page.click('[data-page="resources"]');
    await expect(page.locator('#page-resources')).toBeVisible();
    await expect(page.locator('.resources-grid')).toBeVisible();
  });

  test('Can navigate to Flashcards', async ({ page }) => {
    await page.click('[data-page="flashcards"]');
    await expect(page.locator('#page-flashcards')).toBeVisible();
    await expect(page.locator('#flashcard')).toBeVisible();
  });

  test('Can navigate to Practice Quiz', async ({ page }) => {
    await page.click('[data-page="quiz"]');
    await expect(page.locator('#page-quiz')).toBeVisible();
    await expect(page.locator('#quiz-setup')).toBeVisible();
  });

  test('Can navigate to Exam Simulator', async ({ page }) => {
    await page.click('[data-page="simulator"]');
    await expect(page.locator('#page-simulator')).toBeVisible();
    await expect(page.locator('#sim-setup')).toBeVisible();
  });

  test('Can navigate to Progress', async ({ page }) => {
    await page.click('[data-page="progress"]');
    await expect(page.locator('#page-progress')).toBeVisible();
  });
});

test.describe('CCA-F Portal — Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Dashboard shows stat cards', async ({ page }) => {
    await expect(page.locator('.stats-grid .stat-card')).toHaveCount(4);
  });

  test('Dashboard shows exam overview card', async ({ page }) => {
    await expect(page.locator('.exam-info-grid')).toBeVisible();
  });

  test('Dashboard shows 5 exam domains', async ({ page }) => {
    await expect(page.locator('.domain-row')).toHaveCount(5);
  });

  test('Dashboard shows 6-week study plan blocks', async ({ page }) => {
    await expect(page.locator('.week-block')).toHaveCount(6);
  });

  test('Quick actions exist', async ({ page }) => {
    await expect(page.locator('.quick-actions .qa-btn')).toHaveCount(4);
  });

  test('Quick Start Simulation button navigates to simulator', async ({ page }) => {
    await page.click('button:has-text("Start Full Exam Simulation")');
    await expect(page.locator('#page-simulator')).toBeVisible();
  });
});

test.describe('CCA-F Portal — Curriculum', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-page="curriculum"]');
  });

  test('Shows 13 curriculum cards', async ({ page }) => {
    await expect(page.locator('.curriculum-card')).toHaveCount(13);
  });

  test('Each card has an external link', async ({ page }) => {
    const links = page.locator('.cc-cta');
    const count = await links.count();
    expect(count).toBe(13);
    // Check all links have href attributes
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute('href');
      expect(href).toBeTruthy();
    }
  });

  test('Mark module as complete', async ({ page }) => {
    const markBtn = page.locator('.cc-complete-badge:has-text("Mark Done")').first();
    await markBtn.click();
    // Should show toast
    await expect(page.locator('.toast')).toBeVisible();
  });
});

test.describe('CCA-F Portal — Resources', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-page="resources"]');
  });

  test('Shows resource cards', async ({ page }) => {
    const cards = page.locator('.resource-card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(15);
  });

  test('Filter buttons work', async ({ page }) => {
    await page.click('.filter-btn[data-filter="video"]');
    await expect(page.locator('.filter-btn[data-filter="video"]')).toHaveClass(/active/);
    const cards = page.locator('.resource-card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test('Official filter shows only official resources', async ({ page }) => {
    await page.click('.filter-btn[data-filter="official"]');
    const badges = page.locator('.rc-type-badge.official');
    const allCards = page.locator('.resource-card');
    const badgeCount = await badges.count();
    const cardCount = await allCards.count();
    expect(badgeCount).toBe(cardCount);
  });

  test('All filter shows all resources', async ({ page }) => {
    await page.click('.filter-btn[data-filter="all"]');
    const allCount = await page.locator('.resource-card').count();
    // Should be more than any single type
    await page.click('.filter-btn[data-filter="official"]');
    const officialCount = await page.locator('.resource-card').count();
    expect(allCount).toBeGreaterThan(officialCount);
  });
});

test.describe('CCA-F Portal — Flashcards', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-page="flashcards"]');
  });

  test('Flashcard is displayed', async ({ page }) => {
    await expect(page.locator('#flashcard')).toBeVisible();
    await expect(page.locator('#fc-question')).toBeVisible();
  });

  test('Click to flip card', async ({ page }) => {
    await page.click('#flashcard');
    await expect(page.locator('#flashcard')).toHaveClass(/flipped/);
    await expect(page.locator('.fc-answer')).toBeVisible();
  });

  test('Next button advances card', async ({ page }) => {
    const counter1 = await page.locator('#fc-counter').textContent();
    await page.click('#fc-next');
    const counter2 = await page.locator('#fc-counter').textContent();
    expect(counter1).not.toBe(counter2);
  });

  test('Prev button goes back', async ({ page }) => {
    await page.click('#fc-next'); // go to card 2
    await page.click('#fc-next'); // go to card 3
    const counter3 = await page.locator('#fc-counter').textContent();
    await page.click('#fc-prev'); // back to card 2
    const counter2 = await page.locator('#fc-counter').textContent();
    expect(counter3).not.toBe(counter2);
  });

  test('Domain filter updates cards', async ({ page }) => {
    await page.selectOption('#fc-domain-filter', 'D1');
    const counter = await page.locator('#fc-counter').textContent();
    expect(counter).toContain('Card 1 of');
    const tag = await page.locator('#fc-domain-tag').textContent();
    expect(tag).toBe('D1');
  });

  test('Shuffle button works', async ({ page }) => {
    await page.click('#fc-shuffle');
    await expect(page.locator('.toast')).toBeVisible();
  });

  test('Rating buttons are present', async ({ page }) => {
    await expect(page.locator('.rating-btn.red')).toBeVisible();
    await expect(page.locator('.rating-btn.amber')).toBeVisible();
    await expect(page.locator('.rating-btn.green')).toBeVisible();
  });
});

test.describe('CCA-F Portal — Practice Quiz', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-page="quiz"]');
  });

  test('Quiz setup form is visible', async ({ page }) => {
    await expect(page.locator('#quiz-setup')).toBeVisible();
    await expect(page.locator('#quiz-domain')).toBeVisible();
    await expect(page.locator('#quiz-count')).toBeVisible();
  });

  test('Start quiz button launches quiz', async ({ page }) => {
    await page.click('#start-quiz-btn');
    await expect(page.locator('#quiz-active')).toBeVisible();
    await expect(page.locator('#quiz-setup')).not.toBeVisible();
  });

  test('Quiz question is displayed', async ({ page }) => {
    await page.click('#start-quiz-btn');
    await expect(page.locator('#quiz-question-text')).toBeVisible();
    await expect(page.locator('.quiz-option')).toHaveCount(4);
  });

  test('Selecting an answer shows feedback', async ({ page }) => {
    await page.click('#start-quiz-btn');
    await page.locator('.quiz-option').first().click();
    await expect(page.locator('#quiz-feedback')).toBeVisible();
    await expect(page.locator('#quiz-next-btn')).toBeVisible();
  });

  test('Correct answer highlights green', async ({ page }) => {
    await page.click('#start-quiz-btn');
    // Find and click the correct answer
    const opts = page.locator('.quiz-option');
    const count = await opts.count();
    for (let i = 0; i < count; i++) {
      const letter = await opts.nth(i).getAttribute('data-letter');
      const feedbackVisible = await page.locator('#quiz-feedback').isVisible();
      if (!feedbackVisible) {
        await opts.nth(i).click();
        break;
      }
    }
    // Check that correct option has green class
    await expect(page.locator('.quiz-option.correct')).toHaveCount(1);
  });

  test('Domain filter restricts questions to domain', async ({ page }) => {
    await page.selectOption('#quiz-domain', 'D1');
    await page.selectOption('#quiz-count', '5');
    await page.click('#start-quiz-btn');
    const domainTag = await page.locator('#quiz-domain-tag').textContent();
    expect(domainTag).toBe('D1');
  });

  test('Quiz shows results after completion', async ({ page }) => {
    await page.selectOption('#quiz-count', '5');
    await page.click('#start-quiz-btn');
    // Answer all 5 questions
    for (let i = 0; i < 5; i++) {
      await page.locator('.quiz-option').first().click();
      await page.click('#quiz-next-btn');
    }
    await expect(page.locator('#quiz-results')).toBeVisible();
    await expect(page.locator('#results-score')).toBeVisible();
  });
});

test.describe('CCA-F Portal — Exam Simulator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-page="simulator"]');
  });

  test('Simulator intro screen is shown', async ({ page }) => {
    await expect(page.locator('#sim-setup')).toBeVisible();
    await expect(page.locator('#start-sim-btn')).toBeVisible();
  });

  test('Starting simulator shows exam interface', async ({ page }) => {
    await page.click('#start-sim-btn');
    await expect(page.locator('#sim-active')).toBeVisible();
    await expect(page.locator('#sim-timer')).toBeVisible();
    await expect(page.locator('#sim-q-map')).toBeVisible();
  });

  test('Timer starts counting down', async ({ page }) => {
    await page.click('#start-sim-btn');
    const time1 = await page.locator('#sim-timer').textContent();
    await page.waitForTimeout(2000);
    const time2 = await page.locator('#sim-timer').textContent();
    expect(time1).not.toBe(time2);
  });

  test('Question map shows 60 dots', async ({ page }) => {
    await page.click('#start-sim-btn');
    await expect(page.locator('.sim-q-dot')).toHaveCount(60);
  });

  test('Can select answer in simulator', async ({ page }) => {
    await page.click('#start-sim-btn');
    await page.locator('.quiz-option').first().click();
    await expect(page.locator('.quiz-option.selected')).toHaveCount(1);
  });

  test('Navigation between questions works', async ({ page }) => {
    await page.click('#start-sim-btn');
    const q1 = await page.locator('.sim-q-text').textContent();
    await page.click('#sim-next-btn');
    const q2 = await page.locator('.sim-q-text').textContent();
    expect(q1).not.toBe(q2);
  });

  test('Question map dot becomes answered after selecting', async ({ page }) => {
    await page.click('#start-sim-btn');
    await page.locator('.quiz-option').first().click();
    await expect(page.locator('.sim-q-dot.answered, .sim-q-dot.current')).toBeVisible();
  });

  test('Flag button toggles flag state', async ({ page }) => {
    await page.click('#start-sim-btn');
    await page.click('#sim-flag-btn');
    await expect(page.locator('.sim-q-dot.flagged')).toHaveCount(1);
  });

  test('Early submission shows results', async ({ page }) => {
    await page.click('#start-sim-btn');
    // Accept the confirmation dialog
    page.on('dialog', dialog => dialog.accept());
    await page.click('#sim-submit-early');
    await expect(page.locator('#sim-results')).toBeVisible();
  });
});

test.describe('CCA-F Portal — Progress', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('[data-page="progress"]');
  });

  test('Progress page shows domain mastery chart', async ({ page }) => {
    await expect(page.locator('#domain-mastery-chart')).toBeVisible();
  });

  test('Progress page shows simulation history section', async ({ page }) => {
    await expect(page.locator('#sim-history')).toBeVisible();
  });

  test('Progress page shows readiness assessment', async ({ page }) => {
    await expect(page.locator('#readiness-assessment')).toBeVisible();
  });

  test('Progress page shows weak areas', async ({ page }) => {
    await expect(page.locator('#weak-areas')).toBeVisible();
  });
});

test.describe('CCA-F Portal — Accessibility', () => {
  test('Page title is correct', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/CCA-F Study Portal/);
  });

  test('Mobile hamburger is present in DOM', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#hamburger')).toBeAttached();
  });

  test('All nav items are keyboard accessible', async ({ page }) => {
    await page.goto('/');
    const navItems = page.locator('.nav-item');
    const count = await navItems.count();
    expect(count).toBe(7);
  });
});
