import { Link } from 'react-router-dom';
import { Typography } from '@mui/material';
import { usePageMeta } from '../shared/hooks/usePageMeta';

export const NotFound = () => {
    usePageMeta({
        title: 'Page Not Found',
        description: 'This page does not exist.'
    });

    return (
        <div style={{ display: 'grid', gap: '24px', color: 'white', fontSize: '1.5rem', padding: '14px 24px', textAlign: 'center' }}>
            <Typography variant='h1' className='pageTitle'>
                Page Not Found
            </Typography>
            <p>Go away.</p>
            <Link className='blueLink' to='/'>Back to the home page</Link>
        </div>
    );
}
