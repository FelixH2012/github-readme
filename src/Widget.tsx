import React from 'react';

interface GitHubProfile {
    name: string;
    login: string;
    bio: string;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
    avatar_url: string;
}

interface GitHubEvent {
    created_at: string;
    type: string;
}

interface GitHubRepo {
    name: string;
    description: string;
    language: string;
    stargazers_count: number;
}

interface WidgetProps {
    profile: GitHubProfile;
    events: GitHubEvent[];
    repos: GitHubRepo[];
}

export default function Widget({ profile, events, repos }: WidgetProps) {
    // Logic from original App.tsx
    const generateYearContributions = (year: number) => {
        const startDate = new Date(year, 0, 1);
        const endDate = year === 2026 ? new Date() : new Date(year, 11, 31);
        const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        const contributions = new Array(days).fill(0);

        events.forEach(event => {
            const eventDate = new Date(event.created_at);
            if (eventDate.getFullYear() === year) {
                const diffTime = eventDate.getTime() - startDate.getTime();
                const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays >= 0 && diffDays < days) {
                    contributions[diffDays]++;
                }
            }
        });

        return contributions;
    };

    const contributions2025 = generateYearContributions(2025);
    const contributions2026 = generateYearContributions(2026);
    const total2025 = contributions2025.reduce((sum, count) => sum + count, 0);
    const total2026 = contributions2026.reduce((sum, count) => sum + count, 0);


    const containerStyle: React.CSSProperties = {
        display: 'flex',
        width: '100%',
        height: '100%',
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter',
    };

    const cardStyle: React.CSSProperties = {
        display: 'flex',
        flexDirection: 'row',
        width: '1000px',
        minHeight: '500px',
        backgroundColor: 'white',
        borderRadius: '24px',
        border: '1px solid #e5e5e5',
        overflow: 'hidden',
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    };

    const leftColStyle: React.CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        width: '66.666667%',
        padding: '64px',
        paddingRight: '48px',
    };

    const rightColStyle: React.CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        width: '33.333333%',
        backgroundColor: 'black',
        padding: '64px',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>

                <div style={leftColStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
                        <div style={{ width: '8px', height: '8px', backgroundColor: 'black', borderRadius: '50%' }}></div>
                        <span style={{ fontSize: '12px', letterSpacing: '0.2em', color: '#a3a3a3', textTransform: 'uppercase' }}>
                            Developer Profile
                        </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '32px' }}>
                        <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '96px', fontWeight: 700, lineHeight: 0.9, margin: 0, color: 'black' }}>
                            {profile.name ? profile.name.split(' ')[0] : profile.login}
                        </h1>
                        <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '96px', fontWeight: 300, lineHeight: 0.9, margin: 0, color: 'black' }}>
                            {profile.name ? profile.name.split(' ').slice(1).join(' ') : ''}
                        </h1>
                    </div>

                    <p style={{ fontSize: '20px', color: '#525252', lineHeight: 1.6, marginBottom: '48px', maxWidth: '500px' }}>
                        {profile.bio || 'Full stack developer, music enthusiast'}
                    </p>

                    <div style={{ display: 'flex', gap: '32px', marginBottom: '48px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontFamily: 'Space Grotesk', fontSize: '30px', fontWeight: 600 }}>{profile.public_repos}</span>
                            <span style={{ fontSize: '12px', color: '#a3a3a3', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Repositories</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontFamily: 'Space Grotesk', fontSize: '30px', fontWeight: 600 }}>{profile.followers}</span>
                            <span style={{ fontSize: '12px', color: '#a3a3a3', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Followers</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '48px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', alignItems: 'center' }}>
                                <span style={{ fontSize: '12px', color: '#a3a3a3', letterSpacing: '0.15em', textTransform: 'uppercase' }}>2026</span>
                                <span style={{ fontSize: '12px', color: '#737373' }}>{total2026} events</span>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px', maxWidth: '600px' }}>
                                {contributions2026.slice(0, 100).map((count, i) => {
                                    let bg = '#f5f5f5';
                                    if (count > 0) bg = '#d4d4d4';
                                    if (count > 2) bg = '#737373';
                                    if (count > 4) bg = 'black';
                                    return <div key={i} style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: bg }} />
                                })}
                                {contributions2026.length > 100 && <span style={{ fontSize: '10px', color: '#999' }}>...</span>}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', alignItems: 'center' }}>
                                <span style={{ fontSize: '12px', color: '#a3a3a3', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Recent Work</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {repos && repos.map((repo, i) => (
                                    <div key={i} style={{ display: 'flex', flexDirection: 'column', border: '1px solid #f5f5f5', borderRadius: '8px', padding: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                                            <span style={{ fontSize: '14px', fontWeight: 600, color: 'black' }}>{repo.name}</span>
                                            {repo.language && <span style={{ fontSize: '10px', color: '#737373', textTransform: 'uppercase' }}>{repo.language}</span>}
                                        </div>
                                        <span style={{ fontSize: '12px', color: '#737373', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', maxWidth: '300px' }}>
                                            {repo.description || 'No description'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ backgroundColor: 'black', color: 'white', padding: '12px 20px', borderRadius: '999px', fontSize: '14px', fontWeight: 500 }}>
                            Available
                        </div>
                        <div style={{ border: '1px solid #e5e5e5', color: '#525252', padding: '12px 20px', borderRadius: '999px', fontSize: '14px', fontWeight: 500 }}>
                            Open Source
                        </div>
                    </div>

                </div>

                <div style={rightColStyle}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', alignItems: 'flex-end' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
                            <div style={{ width: '12px', height: '96px', backgroundColor: 'white', borderRadius: '999px' }}></div>
                            <div style={{ width: '12px', height: '128px', backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: '999px' }}></div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', letterSpacing: '0.15em' }}>2026</span>
                            <div style={{ width: '8px', height: '8px', backgroundColor: 'white', borderRadius: '50%' }}></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
