import { User } from './mockUsers';

export interface Match extends User {
    lastMessage: string;
    isNew: boolean;
}

export interface Message {
    id: string;
    text: string;
    sender: string;
    timestamp: string;
}

export const mockMatches: Match[] = [
    {
        id: '2',
        name: 'Jessica',
        age: 26,
        bio: 'Interior designer. Love to travel! ✈️',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
        lastMessage: 'Hey! How are you?',
        isNew: false,
    },
    {
        id: '5',
        name: 'Mia',
        age: 22,
        bio: 'Foodie 🍔. Always looking for the best burger in town.',
        image: 'https://images.unsplash.com/photo-1513207565459-d7f36bfa1222?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=689&q=80',
        lastMessage: 'Let\'s go for burgers!',
        isNew: true,
    },
    {
        id: '6',
        name: 'Sophie',
        age: 24,
        bio: 'Photographer 📷',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80',
        lastMessage: '',
        isNew: true,
    },
];
