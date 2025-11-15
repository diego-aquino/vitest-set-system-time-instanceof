import { expect, it, vi } from 'vitest';

it('should preserve date instanceof after changing the system time', async () => {
  const dateBeforeSettingSystemTime = new Date('2025-11-15T08:00:00.000Z');
  expect(dateBeforeSettingSystemTime).toBeInstanceOf(Date);

  vi.setSystemTime(dateBeforeSettingSystemTime);

  const dateAfterSettingSystemTime = new Date();
  expect(dateAfterSettingSystemTime).toEqual(dateBeforeSettingSystemTime);

  expect(dateAfterSettingSystemTime).toBeInstanceOf(Date);
  expect(dateBeforeSettingSystemTime).toBeInstanceOf(Date);
});
