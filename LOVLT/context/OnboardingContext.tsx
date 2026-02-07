import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface OnboardingData {
    // Identity
    gender: 'male' | 'female' | 'non-binary' | null;
    partnerGender: 'male' | 'female' | 'non-binary' | 'everyone' | null;

    // Preferences
    ageRange: [number, number];
    distance: number;

    // Physical
    height: number | null; // cm
    bodyType: string | null;

    // Intent
    relationshipIntent: 'long-term' | 'short-term' | 'chat' | 'undecided' | null;

    // Family & Pets
    children: string | null;
    petOwner: boolean | null;
    petDetails?: { type: string; size: string; breed: string } | null;

    // Lifestyle
    smoking: 'none' | 'occasional' | 'regular' | null;
    alcohol: 'none' | 'occasional' | 'regular' | null;
    sports: 'none' | 'occasional' | 'regular' | null;

    // Career
    education: string | null;
    occupation: string | null;

    // Interests
    interests: string[];
    matchPreference: 'similar' | 'different' | null;

    // Communication
    communicationStyle: 'deep' | 'humorous' | 'spontaneous' | 'thoughtful' | null;

    // Media (Mock)
    photos: string[];
}

interface OnboardingContextType {
    data: OnboardingData;
    updateData: (updates: Partial<OnboardingData>) => void;
    resetData: () => void;
}

const defaultData: OnboardingData = {
    gender: null,
    partnerGender: null,
    ageRange: [18, 35],
    distance: 50,
    height: null,
    bodyType: null,
    relationshipIntent: null,
    children: null,
    petOwner: null,
    smoking: null,
    alcohol: null,
    sports: null,
    education: null,
    occupation: null,
    interests: [],
    matchPreference: null,
    communicationStyle: null,
    photos: [],
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<OnboardingData>(defaultData);

    const updateData = (updates: Partial<OnboardingData>) => {
        setData((prev) => ({ ...prev, ...updates }));
    };

    const resetData = () => {
        setData(defaultData);
    };

    return (
        <OnboardingContext.Provider value={{ data, updateData, resetData }}>
            {children}
        </OnboardingContext.Provider>
    );
}

export function useOnboarding() {
    const context = useContext(OnboardingContext);
    if (context === undefined) {
        throw new Error('useOnboarding must be used within an OnboardingProvider');
    }
    return context;
}
