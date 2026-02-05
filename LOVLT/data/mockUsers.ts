export interface User {
    id: string;
    name: string;
    age: number;
    bio: string;
    image: string;
}

export const mockUsers: User[] = [
    {
        id: '1',
        name: 'Emily',
        age: 24,
        bio: 'Adventure seeker & coffee lover ☕️',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
    },
    {
        id: '2',
        name: 'Jessica',
        age: 26,
        bio: 'Interior designer. Love to travel! ✈️',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
    },
    {
        id: '3',
        name: 'Sophia',
        age: 23,
        bio: 'Art student 🎨. Dog person 🐶.',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
    },
    {
        id: '4',
        name: 'Isabella',
        age: 25,
        bio: 'Music is my life 🎵. Let\'s go to a concert!',
        image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
    },
    {
        id: '5',
        name: 'Mia',
        age: 22,
        bio: 'Foodie 🍔. Always looking for the best burger in town.',
        image: 'https://images.unsplash.com/photo-1513207565459-d7f36bfa1222?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=689&q=80',
    },
];
