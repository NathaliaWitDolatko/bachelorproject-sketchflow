export const commissions = [
  { id: 1, 
    clientName: "Freja", 
    clientEmail: "freja@fakeemail.com",
    product: "Cat Illustration", 
    type: "Full Body - Scene",
    step: "Final drawing", 
    artistTurn: false, 
    paid: true, 
    deadline: "21 nov",
    tabGroup: "awaiting-client"
   },

  { id: 2, 
    clientName: "Mira", 
    clientEmail: "mira@fakeemail.com",
    product: "Character Icon", 
    type: "Icon - Simple background",
    step: "In progress", 
    artistTurn: true, 
    paid: true, 
    deadline: "23 nov", 
    tabGroup: "your-turn"
  },

  { id: 3, 
    clientName: "Sofie", 
    clientEmail: "sofie@fakeemail.com",
    product: "Reference sheet", 
    type: "No background",
    step: "Offer", 
    artistTurn: false, 
    paid: false, 
    deadline: "8 dec", 
    tabGroup: "awaiting-client"
  },

  { id: 4, 
    clientName: "Hailey", 
    clientEmail: "hailey@fakeemail.com",
    product: "Character Icon", 
    type: "Icon - Simple background",
    step: "Request", 
    artistTurn: true, 
    paid: null, 
    deadline: null, 
    tabGroup: "new-request"
  },
];