import { createContext, useContext } from 'react';
import { appStore } from '@/store/appStore';

export const stores = { 
    appStore
};

export const RootStoreContext = createContext(stores);

export const useStores = () => useContext(RootStoreContext);
