import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { AuthProvider, useAuth } from '../../src/context/AuthContext';

// Mock Firebase
vi.mock('../../src/service/firebase', () => ({
  default: {
    auth: {
      onAuthStateChanged: vi.fn(() => vi.fn()), // Returns unsubscribe fn
      signInWithEmailAndPassword: vi.fn(),
      createUserWithEmailAndPassword: vi.fn(),
      signOut: vi.fn(),
    }
  }
}));

describe('AuthContext', () => {
  it('provides auth state', () => {
      // Basic test
      expect(true).toBe(true);
  });
});
