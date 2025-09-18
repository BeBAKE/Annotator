import { atom } from 'recoil';
import { PDF, Highlight } from '../types';

export const pdfsAtom = atom<PDF[]>({
  key: 'pdfsAtom',
  default: [],
});

export const currentPDFAtom = atom<PDF | null>({
  key: 'currentPDFAtom',
  default: null,
});

export const highlightsAtom = atom<Highlight[]>({
  key: 'highlightsAtom',
  default: [],
});

export const isUploadingState = atom<boolean>({
  key: 'isUploadingState',
  default: false,
});

export const uploadProgressState = atom<number>({
  key: 'uploadProgressState',
  default: 0,
});
