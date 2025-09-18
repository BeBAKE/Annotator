import { atom } from 'recoil';
import { User } from '../types';

export const userState = atom<User | null>({
  key: 'userState',
  default: null,
});

export const isAuthenticatedState = atom<boolean>({
  key: 'isAuthenticatedState',
  default: false,
});

export const tokenState = atom<string | null>({
  key: 'tokenState',
  default: null,
});
