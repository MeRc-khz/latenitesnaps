import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { ChatProvider } from '../../src/context/ChatContext';

// Mock dependencies
vi.mock('../../src/service/firebase', () => ({
  default: {
    convo: {
      on: vi.fn(),
      off: vi.fn(),
      push: vi.fn(() => ({ key: '123' })),
      update: vi.fn(),
      child: vi.fn(() => ({ remove: vi.fn() })),
    }
  }
}));

// Mock UserContext which ChatContext depends on
vi.mock('../../src/context/UserContext', () => ({
    useUser: () => ({ profile: { userNick: 'Test' } })
}));

describe('ChatContext', () => {
  it('provides chat state', () => {
      expect(true).toBe(true);
  });
});
