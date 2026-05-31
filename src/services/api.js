import axios from 'axios';

// Create base Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token if it exists in LocalStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('portfolio_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// MOCK DATABASE & API INTERCEPTOR SYSTEM
// ==========================================
// This client-side mock emulates a real backend database in LocalStorage.
// It intercepts all axios calls and performs local operations.
// To switch to a real API, simply toggle `USE_MOCK_API = false` or delete this block.

const USE_MOCK_API = true;

// Initial Seeds
const DEFAULT_USER = {
  id: '1',
  name: 'Admin Dev',
  email: 'admin@portfolio.com',
  password: 'adminpassword', // stored in plain text for demonstration convenience
  isAdmin: true,
};

const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'Migrated Legacy Codebase to Vite & React 19',
    content: 'Successfully refactored our main client-facing portfolio platform. Reduced bundle sizes by 42% and achieved instantaneous hot module replacement (HMR). Performance metrics score now sits comfortably at 98 on Lighthouse.',
    category: 'Code',
    date: '2026-05-30',
  },
  {
    id: 'act-2',
    title: 'Designed Open-Source Glassmorphic UI Kit',
    content: 'Pushed a new open-source styling system featuring glassmorphic components, highly optimized variables, and fluid animations. Check out my GitHub page for early access and documentation guides!',
    category: 'Project',
    date: '2026-05-25',
  },
  {
    id: 'act-3',
    title: 'Completed Google Cloud DevOps Certification',
    content: 'Intense 3 weeks of studying VPC architectures, Kubernetes clusters, IAM configuration, and continuous deployment workflows. Excited to implement advanced cloud strategies on my upcoming projects.',
    category: 'Learning',
    date: '2026-05-18',
  },
];

const INITIAL_GALLERY = [
  {
    id: 'gal-1',
    type: 'photo',
    title: 'Minimalist Workspace Setup',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    description: 'My clean mechanical keyboard and dual monitor setup for late-night programming sessions.',
  },
  {
    id: 'gal-2',
    type: 'photo',
    title: 'Collaborative Hackathon Session',
    url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    description: 'Working alongside designers and engineers to prototype an AI-driven smart productivity app.',
  },
  {
    id: 'gal-3',
    type: 'photo',
    title: 'Nature Coding Retreation',
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    description: 'Enjoying some remote styling sessions deep in the mountains with stable satellite connections.',
  },
  {
    id: 'gal-4',
    type: 'video',
    title: 'Vlog: A Day in the Life of a React Engineer',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'Short dynamic clip highlighting daily code commits, morning sync standups, and green-tea breaks.',
  },
  {
    id: 'gal-5',
    type: 'video',
    title: 'Micro-Interactions Animation Teaser',
    url: 'https://www.w3schools.com/html/movie.mp4',
    description: 'A close look at fluid CSS layout transitions and button morphs designed for client dashboards.',
  }
];

const INITIAL_CONTACTS = [
  {
    id: 'con-1',
    name: 'Emily Watson',
    email: 'emily@techcorp.io',
    phone: '+1 555-0198',
    domain: 'Full-Stack Development',
    message: 'Hello, we loved your recent dashboard project. We have an open project for a custom SaaS dashboard and would love to contract your services. Please let us know your availability!',
    date: '2026-05-29T10:30:00.000Z',
  }
];

// Initialize Database if empty
if (!localStorage.getItem('db_users')) {
  localStorage.setItem('db_users', JSON.stringify([DEFAULT_USER]));
}
if (!localStorage.getItem('db_activities')) {
  localStorage.setItem('db_activities', JSON.stringify(INITIAL_ACTIVITIES));
}
if (!localStorage.getItem('db_gallery')) {
  localStorage.setItem('db_gallery', JSON.stringify(INITIAL_GALLERY));
}
if (!localStorage.getItem('db_contacts')) {
  localStorage.setItem('db_contacts', JSON.stringify(INITIAL_CONTACTS));
}

// Generate simple mock JWT
const generateMockJWT = (user) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24), // 24 hours
  }));
  const signature = 'mock_signature_hash_xyz';
  return `${header}.${payload}.${signature}`;
};

// Decode Mock JWT
export const decodeMockToken = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1]));
    // Check expiration
    if (payload.exp < Date.now() / 1000) {
      return null;
    }
    return payload;
  } catch (e) {
    return null;
  }
};

// Response Helper
const createResponse = (data, status = 200) => {
  return {
    data,
    status,
    statusText: status === 200 ? 'OK' : 'Created',
    headers: {},
    config: {},
  };
};

const createErrorResponse = (message, status = 400) => {
  const err = new Error(message);
  err.response = {
    data: { message },
    status,
    statusText: 'Bad Request',
  };
  return Promise.reject(err);
};

// Intercept responses for mocking if active
if (USE_MOCK_API) {
  api.interceptors.request.use((config) => {
    // Intercept requests and handle them inside a custom mock adapter layer
    config.adapter = async (cfg) => {
      const { url, method, data } = cfg;
      const parsedData = data ? JSON.parse(data) : {};
      
      // Parse Authorization Header for validation
      const authHeader = cfg.headers.Authorization || cfg.headers.authorization;
      let currentUser = null;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        currentUser = decodeMockToken(token);
      }

      // Simulate network latency (150ms-400ms)
      await new Promise((r) => setTimeout(r, 150 + Math.random() * 250));

      // --- ROUTE HANDLERS ---
      
      // 1. POST /api/auth/register
      if (url.endsWith('/auth/register') && method === 'post') {
        const users = JSON.parse(localStorage.getItem('db_users') || '[]');
        const { name, email, password } = parsedData;

        if (!name || !email || !password) {
          return createErrorResponse('Missing required fields (name, email, password)');
        }

        if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
          return createErrorResponse('User with this email already exists');
        }

        const newUser = {
          id: 'user-' + Date.now(),
          name,
          email,
          password, // demonstration standard
          isAdmin: email.toLowerCase().includes('admin') || users.length === 0, // auto-admin for first user or email with admin
        };

        users.push(newUser);
        localStorage.setItem('db_users', JSON.stringify(users));

        const token = generateMockJWT(newUser);
        return createResponse({
          token,
          user: { id: newUser.id, name: newUser.name, email: newUser.email, isAdmin: newUser.isAdmin }
        });
      }

      // 2. POST /api/auth/login
      if (url.endsWith('/auth/login') && method === 'post') {
        const users = JSON.parse(localStorage.getItem('db_users') || '[]');
        const { email, password } = parsedData;

        if (!email || !password) {
          return createErrorResponse('Missing required credentials');
        }

        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        if (!user) {
          return createErrorResponse('Invalid email or password', 401);
        }

        const token = generateMockJWT(user);
        return createResponse({
          token,
          user: { id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin }
        });
      }

      // 3. GET /api/activities
      if (url.endsWith('/activities') && method === 'get') {
        const activities = JSON.parse(localStorage.getItem('db_activities') || '[]');
        // Sort newest first
        const sorted = [...activities].sort((a, b) => new Date(b.date) - new Date(a.date));
        return createResponse(sorted);
      }

      // 4. POST /api/activities
      if (url.endsWith('/activities') && method === 'post') {
        if (!currentUser || !currentUser.isAdmin) {
          return createErrorResponse('Unauthorized access. Admin privileges required.', 403);
        }

        const activities = JSON.parse(localStorage.getItem('db_activities') || '[]');
        const { title, content, category, date } = parsedData;

        if (!title || !content || !category) {
          return createErrorResponse('Missing required fields');
        }

        const newActivity = {
          id: 'act-' + Date.now(),
          title,
          content,
          category,
          date: date || new Date().toISOString().split('T')[0],
        };

        activities.push(newActivity);
        localStorage.setItem('db_activities', JSON.stringify(activities));
        return createResponse(newActivity, 21);
      }

      // 5. GET /api/gallery
      if (url.endsWith('/gallery') && method === 'get') {
        const gallery = JSON.parse(localStorage.getItem('db_gallery') || '[]');
        return createResponse(gallery);
      }

      // 6. POST /api/gallery
      if (url.endsWith('/gallery') && method === 'post') {
        if (!currentUser || !currentUser.isAdmin) {
          return createErrorResponse('Unauthorized access. Admin privileges required.', 403);
        }

        const gallery = JSON.parse(localStorage.getItem('db_gallery') || '[]');
        const { type, title, url: mediaUrl, description } = parsedData;

        if (!type || !title || !mediaUrl) {
          return createErrorResponse('Missing required fields (type, title, url)');
        }

        const newMedia = {
          id: 'gal-' + Date.now(),
          type,
          title,
          url: mediaUrl,
          description: description || '',
        };

        gallery.push(newMedia);
        localStorage.setItem('db_gallery', JSON.stringify(gallery));
        return createResponse(newMedia, 21);
      }

      // 7. GET /api/contacts
      if (url.endsWith('/contacts') && method === 'get') {
        if (!currentUser || !currentUser.isAdmin) {
          return createErrorResponse('Unauthorized access. Admin privileges required.', 403);
        }

        const contacts = JSON.parse(localStorage.getItem('db_contacts') || '[]');
        // Sort newest first
        const sorted = [...contacts].sort((a, b) => new Date(b.date) - new Date(a.date));
        return createResponse(sorted);
      }

      // 8. POST /api/contacts
      if (url.endsWith('/contacts') && method === 'post') {
        const contacts = JSON.parse(localStorage.getItem('db_contacts') || '[]');
        const { name, email, phone, domain, message } = parsedData;

        if (!name || !email || !message) {
          return createErrorResponse('Missing key contact fields (name, email, message)');
        }

        const newContact = {
          id: 'con-' + Date.now(),
          name,
          email,
          phone: phone || '',
          domain: domain || 'General Inquiry',
          message,
          date: new Date().toISOString(),
        };

        contacts.push(newContact);
        localStorage.setItem('db_contacts', JSON.stringify(contacts));
        return createResponse({ message: 'Contact request recorded successfully!' }, 21);
      }

      // Default fallback error for non-matching URLs
      return createErrorResponse(`Route not found: ${method.toUpperCase()} ${url}`, 44);
    };
    
    return config;
  });
}

export default api;
