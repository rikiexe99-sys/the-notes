import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Button } from './components/Button';
import { AppView, Message, UserProfile } from './types';
import { generateIcebreaker, moderateMessage } from './services/geminiService';
import * as Storage from './services/storageService';
import { 
  PaperAirplaneIcon, 
  SparklesIcon, 
  TrashIcon, 
  ShareIcon, 
  CheckIcon,
  LinkIcon,
  HomeIcon,
  UserIcon,
  ArrowRightOnRectangleIcon,
  EnvelopeOpenIcon,
  EnvelopeIcon,
  CameraIcon
} from '@heroicons/react/24/outline';

// ---- COMPONENTS ----

// 1. Landing / Auth Screen
const Landing: React.FC<{ onViewChange: (v: AppView) => void }> = ({ onViewChange }) => {
  return (
    <div className="flex flex-col items-center justify-center flex-1 text-center space-y-12 animate-enter py-12">
      <div className="space-y-6 max-w-xs mx-auto">
        <div className="w-16 h-16 border-2 border-[#1a1a1a] rounded-full flex items-center justify-center mx-auto mb-6">
            <EnvelopeIcon className="w-8 h-8 stroke-1" />
        </div>
        <h1 className="text-5xl font-serif text-[#1a1a1a] tracking-tight leading-none">
          Send & Receive<br/><span className="italic">Secrets.</span>
        </h1>
        <p className="text-[#1a1a1a]/60 font-mono text-sm leading-relaxed">
          Create your personal mailbox. Share the link. Read what people really think, anonymously.
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <Button onClick={() => onViewChange(AppView.AUTH_SIGNUP)}>
          Get Started
        </Button>
        <Button variant="ghost" onClick={() => onViewChange(AppView.AUTH_LOGIN)}>
          I have an account
        </Button>
      </div>
    </div>
  );
};

const AuthForm: React.FC<{ type: 'login' | 'signup', onAuth: (u: UserProfile) => void, onSwitch: () => void }> = ({ type, onAuth, onSwitch }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState(''); // Simulated
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      let user;
      if (type === 'signup') {
         if (username.length < 3) throw new Error("Username must be at least 3 chars.");
         user = await Storage.registerUser(username, `${username}@example.com`);
      } else {
         user = await Storage.loginUser(username);
      }
      onAuth(user);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleMock = async () => {
    setLoading(true);
    setTimeout(async () => {
        try {
            // Simulate a Google User
            const randomName = "user_" + Math.floor(Math.random() * 1000);
            const user = await Storage.registerUser(randomName, "google_user@gmail.com").catch(() => Storage.loginUser(randomName));
            onAuth(user);
        } catch (e) {
             setError("Google Sign In simulation failed. Try manual.");
             setLoading(false);
        }
    }, 1500);
  };

  return (
    <div className="flex flex-col justify-center flex-1 animate-enter max-w-sm mx-auto w-full">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-serif">{type === 'login' ? 'Welcome Back' : 'Claim Mailbox'}</h2>
        <p className="text-xs font-mono text-[#1a1a1a]/40 mt-2">Enter your details to access your notes.</p>
      </div>

      <div className="space-y-4 mb-8">
        <Button variant="google" onClick={handleGoogleMock} isLoading={loading} className="w-full justify-center">
          <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2 12.73C2 18.67 6.42 23.46 12.1 23.46c6.09 0 10.14-4.29 10.14-10.35c0-.66-.05-1.07-.05-1.07z"/></svg>
          Continue with Google
        </Button>
        <div className="relative text-center">
             <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#1a1a1a]/10"></div></div>
             <span className="relative bg-[#F2F0E9] px-2 text-[10px] uppercase text-[#1a1a1a]/40">Or continue with email</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
            <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#1a1a1a]/50">Username</label>
                <input 
                    className="w-full bg-white border border-[#1a1a1a]/10 p-3 font-mono focus:outline-none focus:border-[#1a1a1a] transition-colors rounded-sm"
                    placeholder="e.g. ghost_writer"
                    value={username}
                    onChange={e => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                    required
                />
            </div>
            {type === 'signup' && (
             <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#1a1a1a]/50">Password</label>
                <input 
                    type="password"
                    className="w-full bg-white border border-[#1a1a1a]/10 p-3 font-mono focus:outline-none focus:border-[#1a1a1a] transition-colors rounded-sm"
                    placeholder="••••••••"
                    required
                />
            </div>
            )}
        </div>

        {error && <p className="text-red-800 text-xs font-mono bg-red-50 p-2 border-l-2 border-red-800">{error}</p>}

        <Button className="w-full" isLoading={loading}>
            {type === 'login' ? 'Open Desk' : 'Create Account'}
        </Button>
      </form>

      <p className="text-center mt-6 text-xs text-[#1a1a1a]/60">
        {type === 'login' ? "Don't have a mailbox? " : "Already have a mailbox? "}
        <button onClick={onSwitch} className="underline font-bold hover:text-[#1a1a1a]">{type === 'login' ? 'Create one' : 'Login'}</button>
      </p>
    </div>
  );
};

// 2. Dashboard
const Dashboard: React.FC<{ user: UserProfile }> = ({ user }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const loadMessages = () => {
    const msgs = Storage.getMessagesForUser(user.username);
    setMessages(msgs);
    setLoading(false);
  };

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 5000); // Polling for new messages
    return () => clearInterval(interval);
  }, [user]);

  const handleDelete = (id: string) => {
    if(confirm("Burn this note?")) {
        Storage.deleteMessage(id);
        loadMessages();
    }
  };

  const handleRead = (id: string) => {
      Storage.markAsRead(id);
      loadMessages();
  };

  // Construct URL based on hash for easy sharing without backend routing
  const shareUrl = `${window.location.origin}${window.location.pathname}#${user.username}`;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Screenshot Simulation (just visual alert)
  const handleShareStory = () => {
      alert("📸 Capture Mode: Take a screenshot of the note now to share on your story!");
  };

  return (
    <div className="animate-enter flex-1 flex flex-col">
       {/* Share Section */}
       <div className="mb-10 bg-white p-6 border border-[#1a1a1a]/5 shadow-sm rounded-sm flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 text-center md:text-left">
              <h3 className="font-serif italic text-xl mb-1">Your Drop Box Link</h3>
              <p className="text-xs text-[#1a1a1a]/40 font-mono">Share this link on Instagram Stories or Bio.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
             <Button variant="secondary" onClick={copyLink} className="flex-1 whitespace-nowrap text-xs py-3 gap-2">
                {copied ? <CheckIcon className="w-4 h-4"/> : <LinkIcon className="w-4 h-4"/>}
                {copied ? 'Copied' : 'Copy Link'}
             </Button>
             <Button variant="icon" onClick={() => window.open(shareUrl, '_blank')} title="Test Link">
                <PaperAirplaneIcon className="w-4 h-4" />
             </Button>
          </div>
       </div>

       {/* Messages */}
       <div className="space-y-4 pb-20">
          <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a1a1a]/40 mb-4 flex items-center justify-between">
              <span>Inbox ({messages.length})</span>
              <button onClick={loadMessages}><ArrowRightOnRectangleIcon className="w-4 h-4 rotate-90"/></button>
          </h3>
          
          {loading ? (
             <div className="text-center py-10 font-mono text-xs animate-pulse">Checking mailbox...</div>
          ) : messages.length === 0 ? (
              <div className="text-center py-20 border-2 border-dashed border-[#1a1a1a]/5 rounded-sm">
                  <p className="font-serif italic text-lg text-[#1a1a1a]/40">Silence is golden.</p>
                  <p className="text-xs mt-2 font-mono text-[#1a1a1a]/30">But notes are better.</p>
              </div>
          ) : (
              messages.map(msg => (
                  <div key={msg.id} className="relative group perspective">
                      {/* Envelope / Note Visual */}
                      <div className={`
                         relative bg-white p-6 md:p-8 paper-shadow border transition-all duration-300
                         ${!msg.isRead ? 'border-l-4 border-l-[#1a1a1a]' : 'border border-[#1a1a1a]/5'}
                      `}>
                          {!msg.isRead && (
                             <span className="absolute top-4 right-4 text-[9px] bg-[#1a1a1a] text-white px-2 py-0.5 uppercase tracking-wider rounded-sm font-bold">New</span>
                          )}
                          
                          <p className="font-mono text-lg leading-relaxed text-[#2c2c2c] whitespace-pre-wrap mb-6">
                              {msg.content}
                          </p>

                          <div className="flex items-center justify-between border-t border-[#1a1a1a]/5 pt-4 opacity-50 group-hover:opacity-100 transition-opacity">
                              <span className="text-[10px] uppercase tracking-widest font-mono">
                                  {new Date(msg.timestamp).toLocaleDateString()}
                              </span>
                              <div className="flex gap-3">
                                  {!msg.isRead && (
                                    <button onClick={() => handleRead(msg.id)} title="Mark Read">
                                        <EnvelopeOpenIcon className="w-4 h-4 hover:text-green-700" />
                                    </button>
                                  )}
                                  <button onClick={handleShareStory} title="Share as Image">
                                     <CameraIcon className="w-4 h-4 hover:text-blue-700" />
                                  </button>
                                  <button onClick={() => handleDelete(msg.id)} title="Delete">
                                     <TrashIcon className="w-4 h-4 hover:text-red-700" />
                                  </button>
                              </div>
                          </div>
                      </div>
                  </div>
              ))
          )}
       </div>
    </div>
  );
};

// 3. Profile
const Profile: React.FC<{ user: UserProfile, onLogout: () => void }> = ({ user, onLogout }) => {
    const messages = Storage.getMessagesForUser(user.username);
    
    return (
        <div className="animate-enter flex-1 flex flex-col items-center pt-10">
            <div className="w-24 h-24 rounded-full bg-[#1a1a1a] text-[#F2F0E9] flex items-center justify-center font-serif italic text-4xl mb-6 shadow-lg">
                {user.avatarInitial}
            </div>
            <h2 className="text-3xl font-serif mb-1">{user.username}</h2>
            <p className="font-mono text-xs text-[#1a1a1a]/40 mb-8">{user.email}</p>

            <div className="grid grid-cols-2 gap-4 w-full max-w-xs mb-10">
                <div className="bg-white p-4 border border-[#1a1a1a]/5 text-center shadow-sm">
                    <div className="text-2xl font-bold font-mono">{messages.length}</div>
                    <div className="text-[9px] uppercase tracking-widest opacity-40">Notes Received</div>
                </div>
                <div className="bg-white p-4 border border-[#1a1a1a]/5 text-center shadow-sm">
                    <div className="text-2xl font-bold font-mono">0</div>
                    <div className="text-[9px] uppercase tracking-widest opacity-40">Notes Sent</div>
                </div>
            </div>

            <Button variant="secondary" onClick={onLogout} className="w-full max-w-xs gap-2">
                <ArrowRightOnRectangleIcon className="w-4 h-4" />
                Sign Out
            </Button>
        </div>
    );
};

// 4. Public Send (Stranger View)
const PublicSend: React.FC<{ targetUser: string, onGoHome: () => void }> = ({ targetUser, onGoHome }) => {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleSend = async () => {
      if(!message.trim()) return;
      setLoading(true);
      setError('');

      try {
          const modResult = await moderateMessage(message);
          if (!modResult.isSafe) {
              throw new Error("Message blocked: " + (modResult.reason || "Please be kind."));
          }
          
          await Storage.sendMessage(targetUser, message);
          setSent(true);
      } catch (e: any) {
          setError(e.message);
      } finally {
          setLoading(false);
      }
  };

  const handleAI = async () => {
      setGenerating(true);
      const q = await generateIcebreaker();
      setMessage(q);
      setGenerating(false);
  };

  if (sent) {
      return (
          <div className="flex flex-col items-center justify-center flex-1 text-center animate-enter space-y-8">
               <div className="w-20 h-20 bg-[#1a1a1a] text-white rounded-full flex items-center justify-center">
                   <PaperAirplaneIcon className="w-8 h-8"/>
               </div>
               <div>
                   <h2 className="text-3xl font-serif italic mb-2">Sent.</h2>
                   <p className="text-xs font-mono opacity-50">Your secret is safe with us.</p>
               </div>
               <div className="space-y-3 w-full max-w-xs">
                   <Button variant="secondary" onClick={() => { setSent(false); setMessage(''); }} className="w-full">
                       Send Another
                   </Button>
                   <Button variant="ghost" onClick={onGoHome} className="w-full">
                       Create your own mailbox
                   </Button>
               </div>
          </div>
      );
  }

  return (
      <div className="animate-enter flex-1 flex flex-col pt-6">
           <header className="flex justify-between items-start mb-8">
               <div className="text-left">
                    <span className="text-[10px] uppercase tracking-widest text-[#1a1a1a]/40 font-bold">Writing to</span>
                    <h2 className="text-3xl font-serif mt-1">@{targetUser}</h2>
               </div>
               <Button variant="icon" onClick={onGoHome} title="Go Home">
                   <HomeIcon className="w-5 h-5"/>
               </Button>
           </header>

           <div className="flex-1 max-w-md mx-auto w-full flex flex-col">
               <div className="relative flex-1 mb-6">
                   <textarea
                       className="w-full h-full min-h-[300px] bg-white border border-[#1a1a1a]/10 p-6 text-lg font-mono leading-relaxed focus:outline-none focus:border-[#1a1a1a] transition-all resize-none shadow-sm rounded-sm"
                       placeholder="Type your anonymous note..."
                       value={message}
                       onChange={e => setMessage(e.target.value)}
                       maxLength={500}
                   />
                   <div className="absolute bottom-4 right-4">
                       <button onClick={handleAI} disabled={generating} className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#1a1a1a]/40 hover:text-[#8B4513] transition-colors">
                           <SparklesIcon className={`w-4 h-4 ${generating ? 'animate-spin' : ''}`}/>
                           {generating ? 'Thinking...' : 'Need Ideas?'}
                       </button>
                   </div>
               </div>

               {error && <div className="mb-4 p-3 bg-red-50 text-red-800 text-xs font-mono border-l-2 border-red-800">{error}</div>}

               <Button onClick={handleSend} isLoading={loading} disabled={!message.trim()} className="w-full">
                   Drop Note
               </Button>
               <p className="text-center mt-4 text-[10px] opacity-40 uppercase">Anonymous & Encrypted</p>
           </div>
      </div>
  );
};

// ---- MAIN APP ----

export default function App() {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [publicTarget, setPublicTarget] = useState<string | null>(null);

  useEffect(() => {
    // 1. Check Session
    const session = Storage.getSession();
    if (session) setUser(session);

    // 2. Handle Hash Routing
    const handleHash = () => {
        const hash = window.location.hash.substring(1);
        if (hash) {
            if (session && hash === session.username) {
                // If looking at own link, go to dashboard
                setView(AppView.DASHBOARD);
                setPublicTarget(null);
            } else {
                // Looking at someone else's link
                setPublicTarget(hash);
                setView(AppView.PUBLIC_SEND);
            }
        } else {
            // No hash
            if (session) setView(AppView.DASHBOARD);
            else setView(AppView.LANDING);
            setPublicTarget(null);
        }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleAuth = (u: UserProfile) => {
      setUser(u);
      // If there was a target in URL that matches me, clear it.
      // Otherwise, default behavior via useEffect will take over when hash changes if we set it.
      window.location.hash = u.username; 
  };

  const handleLogout = () => {
      Storage.logoutUser();
      setUser(null);
      window.location.hash = '';
      setView(AppView.LANDING);
  };

  // View Router
  const renderView = () => {
      if (publicTarget && view === AppView.PUBLIC_SEND) {
          return <PublicSend targetUser={publicTarget} onGoHome={() => { window.location.hash = ''; }} />;
      }
      
      switch (view) {
          case AppView.LANDING:
              return <Landing onViewChange={setView} />;
          case AppView.AUTH_LOGIN:
              return <AuthForm type="login" onAuth={handleAuth} onSwitch={() => setView(AppView.AUTH_SIGNUP)} />;
          case AppView.AUTH_SIGNUP:
              return <AuthForm type="signup" onAuth={handleAuth} onSwitch={() => setView(AppView.AUTH_LOGIN)} />;
          case AppView.DASHBOARD:
              return user ? <Dashboard user={user} /> : <Landing onViewChange={setView} />;
          case AppView.PROFILE:
              return user ? <Profile user={user} onLogout={handleLogout} /> : <Landing onViewChange={setView} />;
          default:
              return <Landing onViewChange={setView} />;
      }
  };

  return (
    <Layout user={user} onViewChange={setView}>
        {renderView()}
    </Layout>
  );
}