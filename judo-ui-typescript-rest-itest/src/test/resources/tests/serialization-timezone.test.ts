import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import {
    serializerUtil,
    serviceDateToUiDate,
    uiDateToServiceDate,
} from '../src/services/data-api/rest/serialization';

const originalTimeZone = process.env.TZ;

// The offset proves that the zone is really in effect
describe.each([
    ['America/New_York', 240],
    ['America/Los_Angeles', 420],
    ['UTC', 0],
    ['Europe/Budapest', -120],
    ['Asia/Tokyo', -540],
    ['Pacific/Kiritimati', -840],
])('Dates in %s', (timeZone, summerOffset) => {
    beforeEach(() => {
        process.env.TZ = timeZone;
        expect(new Date(2026, 6, 15).getTimezoneOffset()).toBe(summerOffset);
    });

    afterEach(() => {
        if (originalTimeZone === undefined) {
            delete process.env.TZ;
        } else {
            process.env.TZ = originalTimeZone;
        }
    });

    test('Date is read as the same calendar day', () => {
        expect(serializerUtil.deserializeDate('2026-07-15')).toEqual(new Date(2026, 6, 15));
        expect(serviceDateToUiDate('2026-01-01')).toEqual(new Date(2026, 0, 1));
    });

    test.each(['2026-01-01', '2026-03-08', '2026-03-29', '2026-07-15', '2026-10-25', '2026-12-31', '2028-02-29'])(
        'Saving %s repeatedly does not change it',
        (date) => {
            let current: string | null | undefined = date;
            for (let i = 0; i < 3; i++) {
                current = serializerUtil.serializeDate(serializerUtil.deserializeDate(current));
            }
            expect(current).toBe(date);
        },
    );

    test('Date string is sent as the same calendar day', () => {
        expect(uiDateToServiceDate('2026-07-15')).toBe('2026-07-15');
    });

    test('Picked day is sent as the same calendar day', () => {
        expect(uiDateToServiceDate(new Date(2026, 6, 15))).toBe('2026-07-15');
        expect(uiDateToServiceDate(new Date(2026, 6, 15, 23, 59, 59))).toBe('2026-07-15');
    });

    test('Timestamp is the same point in time', () => {
        const timestamp = serializerUtil.deserializeTimestamp('2026-07-15T22:30:00.123Z');
        expect(timestamp).toEqual(new Date(Date.UTC(2026, 6, 15, 22, 30, 0, 123)));
        expect(serializerUtil.serializeTimestamp(timestamp)).toBe('2026-07-15T22:30:00.123Z');
        expect(serializerUtil.deserializeTimestamp('2026-07-16T00:30:00+02:00')).toEqual(
            new Date(Date.UTC(2026, 6, 15, 22, 30)),
        );
    });

    test('Empty values', () => {
        expect(serializerUtil.serializeDate(null)).toBeNull();
        expect(serializerUtil.serializeDate(undefined)).toBeNull();
        expect(serializerUtil.deserializeDate(null)).toBeNull();
        expect(serializerUtil.deserializeDate(undefined)).toBeUndefined();
    });
});
