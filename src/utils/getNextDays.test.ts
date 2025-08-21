
import { getNextDays } from './getNextDays';

describe('getNextDays', () => {
    it('should return an array of 5 days', () => {
        const days = getNextDays();
        expect(days.length).toBe(5);
    });

    it('should return dates in the format DD/MM', () => {
        const days = getNextDays();
        days.forEach(day => {
            expect(day).toMatch(/^\d{2}\/\d{2}$/);
        });
    });

    it('should return the next 5 days from today', () => {
        const today = new Date();
        const days = getNextDays();

        days.forEach((day, index) => {
            const expectedDate = new Date(today);
            expectedDate.setDate(today.getDate() + index + 1);
            const formattedDate = expectedDate.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });
            expect(day).toBe(formattedDate);
        });
    });
})



