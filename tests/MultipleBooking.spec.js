const { test, expect } = require('@playwright/test');
require('dotenv').config();

test('Test Multiple Bookings', async ({ page }) => {

    const email = process.env.EVENTHUB_EMAIL;
    const password = process.env.EVENTHUB_PASSWORD;

    const event1Title = 'World Tech Summit';
    const event1TicketCount = '1';

    const event2Title = 'Dilli Diwali Mela';
    const event2TicketCount = '2';

    const customerNameInput = 'John Doe';
    const customerEmailInput = 'johndoe@email.com';
    const customerPhoneInput = '8779717955';

    // Sign in
    await page.goto('https://eventhub.rahulshettyacademy.com/login')
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Sign In', exact: true }).click();

    // Navigate to Events page
    await page.getByText('Browse Events →').click();

    // Create first booking
    await page.getByPlaceholder('Search events, venues…').fill('World');
    await page.getByRole('combobox').first().selectOption('Conference');
    await page.getByRole('combobox').nth(1).selectOption({ label: 'Hyderabad' });

    let matchingCard = page.getByTestId('event-card').filter({ hasText: event1Title });
    await expect(matchingCard.first()).toBeVisible();
    await expect(matchingCard).toHaveCount(1);
    await expect(matchingCard).toBeVisible();

    // Complete checkout with deterministic customer details
    await expect(matchingCard.getByRole('link', { name: 'Book Now' })).toBeVisible()
    await matchingCard.getByRole('link', { name: 'Book Now' }).click();
    await expect(page.getByRole('heading', { name: 'Book Tickets' })).toBeVisible();

    // updated the while block - sets the ticket count in the bookTicketCount variable
    let bookTicketCount = (await page.locator('#ticket-count').textContent())?.trim();
    // while (bookTicketCount !== event1TicketCount) {
    //     await page.getByRole('button', { name: '+' }).click();
    //     bookTicketCount = (await page.locator('#ticket-count').textContent())?.trim();
    // }
    for (let i = 0; i < Number(event1TicketCount) - 1; i++) {
        await page.getByRole('button', { name: '+' }).click();
    }
    // asserting the ticket count is as expected.
    await expect(page.locator('#ticket-count')).toHaveText(event1TicketCount);

    await page.getByRole('textbox', { name: 'Full Name' }).fill(customerNameInput);
    await page.getByRole('textbox', { name: 'Email' }).fill(customerEmailInput);
    await page.getByRole('textbox', { name: 'Phone Number' }).fill(customerPhoneInput);
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    await page.getByText('Booking Confirmed!').waitFor();

    // Capture & verify first booking payload
    console.log("------ BOOK TICKET PAGE FOR FIRST BOOKING ------");

    // Update - Capturing the event title
    const booking1EventTitle = (await page.locator('h1.font-bold').textContent())?.trim();
    console.log(`First Booking Title: ${booking1EventTitle}`);

    const booking1Ref = (await page.locator('div.flex').filter({ hasText: 'Booking Ref' }).locator('span.font-medium').textContent())?.trim();
    console.log(`First Booking Ref: ${booking1Ref}`);
    const booking1CustomerName = (await page.locator('div.flex').filter({ hasText: 'Customer' }).locator('span.font-medium').textContent())?.trim();
    console.log(`First Booking Customer Name: ${booking1CustomerName}`);
    const booking1TicketCount = (await page.locator('div.flex').filter({ hasText: 'Tickets' }).locator('span.font-medium').textContent())?.trim();
    console.log(`First Booking Ticket count: ${booking1TicketCount}`);
    const booking1TotalPrice = (await page.locator('div.flex').filter({ hasText: 'Total' }).locator('span.font-medium').textContent())?.trim();
    console.log(`First Booking Total price: ${booking1TotalPrice}`);

    // booking 1 reference is non-empty
    expect(booking1Ref).toBeTruthy();
    // booking 1 ticket count is 1
    expect(booking1TicketCount).toEqual(event1TicketCount);

    // Return to Events catalog and create second booking
    await page.goBack();
    await page.getByRole('button', { name: 'Clear Filters' }).click();

    await page.getByPlaceholder('Search events, venues…').fill('Dilli');
    await page.getByRole('combobox').first().selectOption('Festival');
    await page.getByRole('combobox').nth(1).selectOption({ label: 'Delhi' });

    matchingCard = page.getByTestId('event-card').filter({ hasText: event2Title });
    await expect(matchingCard.first()).toBeVisible();
    await expect(matchingCard).toHaveCount(1);
    await expect(matchingCard).toBeVisible();

    await matchingCard.getByRole('link', { name: 'Book Now' }).click();
    await page.getByRole('heading', { name: 'Book Tickets' }).waitFor();
    await expect(page.getByRole('heading', { name: 'Book Tickets' })).toBeVisible();

    bookTicketCount = (await page.locator('#ticket-count').textContent())?.trim();
    // while (bookTicketCount !== event2TicketCount) {
    //     await page.getByRole('button', { name: '+' }).click();
    //     await expect(page.locator('#ticket-count')).toHaveText(event2TicketCount);
    // }
    for (let i = 0; i < Number(event2TicketCount) - 1; i++) {
        await page.getByRole('button', { name: '+' }).click();
    }
    // asserting the ticket count is as expected.
    await expect(page.locator('#ticket-count')).toHaveText(event2TicketCount);

    await page.getByRole('textbox', { name: 'Full Name' }).fill(customerNameInput);
    await page.getByRole('textbox', { name: 'Email' }).fill(customerEmailInput);
    await page.getByRole('textbox', { name: 'Phone Number' }).fill(customerPhoneInput);
    await page.getByRole('button', { name: 'Confirm Booking' }).click();
    await page.getByText('Booking Confirmed!').waitFor();

    // Capture second booking payload & confirm it differs from first booking
    console.log("------ BOOK TICKET PAGE FOR SECOND BOOKING ------");

    // Update - Capturing the event title
    const booking2EventTitle = (await page.locator('h1.font-bold').textContent())?.trim();
    console.log(`Second Booking Title: ${booking2EventTitle}`);

    const booking2Ref = (await page.locator('div.flex').filter({ hasText: 'Booking Ref' }).locator('span.font-medium').textContent())?.trim();
    console.log(`Second Booking Ref: ${booking2Ref}`);
    const booking2CustomerName = (await page.locator('div.flex').filter({ hasText: 'Customer' }).locator('span.font-medium').textContent())?.trim();
    console.log(`Second Booking Customer Name: ${booking2CustomerName}`);
    const booking2TicketCount = (await page.locator('div.flex').filter({ hasText: 'Tickets' }).locator('span.font-medium').textContent())?.trim();
    console.log(`Second Booking Ticket count: ${booking2TicketCount}`);
    const booking2TotalPrice = (await page.locator('div.flex').filter({ hasText: 'Total' }).locator('span.font-medium').textContent())?.trim();
    console.log(`Second Booking Total price: ${booking2TotalPrice}`);

    expect(booking2Ref).toBeTruthy();
    expect(booking2TicketCount).toEqual(event2TicketCount);
    expect(booking2Ref).not.toEqual(booking1Ref);

    // expect(event2Title).not.toEqual(event1Title);
    // confirming the first booking title differs from second booking title
    expect(booking2EventTitle).not.toEqual(booking1EventTitle);

    // Open My Bookings and locate both cards by booking reference text only (do not assume card order)
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');

    console.log(`------ MY BOOKINGS PAGE ------`);
    // Verify Booking 1 Card
    const booking1 = page.locator('#booking-card').filter({ hasText: booking1Ref });
    await expect(booking1).toBeVisible();
    await expect(booking1.locator('.booking-ref')).toHaveText(booking1Ref);
    await expect(booking1.getByText('confirmed')).toBeVisible();
    await expect(booking1.locator('h3.text-base')).toHaveText(booking1EventTitle);  // updated from event1Title to booking1EventTitle value cpatured from confirmed booking page.
    const booking1_ticketCount = (await booking1.getByText('Ticket').textContent())?.match(/\d+/)?.[0];// initially 🎫 1 ticket is return using match() to extract value 1. 
    expect(booking1_ticketCount).toBe(booking1TicketCount);  // updated from literal value "1" to booking1TicketCount value cpatured from confirmed booking page.
    await expect(booking1.locator('div.flex p:has-text("$")')).toHaveText(booking1TotalPrice);

    const finalBookingId1 = (await booking1.locator('#booking-id').textContent()).replace('#', '');
    expect(finalBookingId1).toMatch(/^\d+$/);
    console.log(`Booking 1 Reference ${booking1Ref} verified with ID: ${finalBookingId1}`);

    // Verify Booking 2 Card
    const booking2 = page.locator('#booking-card').filter({ hasText: booking2Ref });
    await expect(booking2).toBeVisible();
    await expect(booking2.locator('.booking-ref')).toHaveText(booking2Ref);
    await expect(booking2.getByText('confirmed')).toBeVisible();
    await expect(booking2.locator('h3.text-base')).toHaveText(booking2EventTitle); // updated from event2Title to booking2EventTitle value cpatured from confirmed booking page.
    const booking2_ticketCount = (await booking2.getByText('Ticket').textContent())?.match(/\d+/)?.[0]; // initially 🎫 2 tickets is return using match() to extract value 2. 
    expect(booking2_ticketCount).toBe(booking2TicketCount);    // updated from literal value "2" to booking2TicketCount value cpatured from confirmed booking page.
    await expect(booking2.locator('div.flex p:has-text("$")')).toHaveText(booking2TotalPrice);

    const finalBookingId2 = (await booking2.locator('#booking-id').textContent()).replace('#', '');
    expect(finalBookingId2).toMatch(/^\d+$/);
    console.log(`Booking 2 Reference ${booking2Ref} verified with ID: ${finalBookingId2}`);

    // Navigate to First Booking's Detail Page
    await expect(booking1.getByRole('button', { name: 'View Details' })).toBeVisible();
    await booking1.getByRole('button', { name: 'View Details' }).click();
    await expect(page).toHaveURL(`https://eventhub.rahulshettyacademy.com/bookings/${finalBookingId1}`);

    // BOOKINGS DETAILS PAGE - BOOKING 1
    await expect(page.getByText(booking1Ref).first()).toBeVisible();
    const bookingDetail = page.locator('div.space-y-3 div.flex');
    await expect(bookingDetail.filter({ hasText: 'Event' }).locator('span.text-right')).toHaveText(booking1EventTitle);    // Update the event1Title to booking1EventTitle
    await expect(bookingDetail.filter({ hasText: 'Email' }).locator('span.text-right')).toHaveText(customerEmailInput);

    //await expect(bookingDetail.filter({ hasText: 'Tickets' }).locator('span.text-right')).toHaveText('1');

    // Comparing the Ticket count value with booking1TicketCount, the value captured from the Booking confirmed Page.
    await expect(bookingDetail.filter({ hasText: 'Tickets' }).locator('span.text-right')).toHaveText(booking1TicketCount)

    await expect(bookingDetail.filter({ hasText: 'Price per ticket' }).locator('span.text-right')).toHaveText('$1,500');

    //await expect(bookingDetail.filter({ hasText: 'Total Paid' }).locator('span').filter({ hasText: '$' })).toHaveText('$1,500');

    // Comparing the Total Paid value with booking1TotalPrice, the value captured from the Booking confirmed Page.
    await expect(bookingDetail.filter({ hasText: 'Total Paid' }).locator('span').filter({ hasText: '$' })).toHaveText(booking1TotalPrice)

    // Return to My Bookings, re-find Second Booking by reference, and verify its Detail Page
    await page.goBack();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');

    const booking2ReFound = page.locator('#booking-card').filter({ hasText: booking2Ref });
    await expect(booking2ReFound.getByRole('button', { name: 'View Details' })).toBeVisible();
    await booking2ReFound.getByRole('button', { name: 'View Details' }).click();
    await expect(page).toHaveURL(`https://eventhub.rahulshettyacademy.com/bookings/${finalBookingId2}`);

    // BOOKINGS DETAILS PAGE - BOOKING 2
    await expect(bookingDetail.filter({ hasText: 'Event' }).locator('span.text-right')).toHaveText(booking2EventTitle);     // Update the event2Title to booking2EventTitle 
    await expect(bookingDetail.filter({ hasText: 'Email' }).locator('span.text-right')).toHaveText(customerEmailInput);

    // await expect(bookingDetail.filter({ hasText: 'Tickets' }).locator('span.text-right')).toHaveText('2');

    // Comparing the Ticket count value with booking2TicketCount, the value captured from the Booking confirmed Page.
    await expect(bookingDetail.filter({ hasText: 'Tickets' }).locator('span.text-right')).toHaveText(booking2TicketCount)

    await expect(bookingDetail.filter({ hasText: 'Price per ticket' }).locator('span.text-right')).toHaveText('$300');

    // await expect(bookingDetail.filter({ hasText: 'Total Paid' }).locator('span').filter({ hasText: '$' })).toHaveText('$600');

    // Comparing the Total Paid value with booking2TotalPrice, the value captured from the Booking confirmed Page.
    await expect(bookingDetail.filter({ hasText: 'Total Paid' }).locator('span').filter({ hasText: '$' })).toHaveText(booking2TotalPrice)

    // Confirm first booking's reference does not appear by mistake on the second booking's detail page
    await expect(page.getByText(booking1Ref)).toHaveCount(0);
});