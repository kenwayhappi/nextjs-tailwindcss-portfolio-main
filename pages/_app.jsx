import '../styles/globals.css';
import { Analytics } from '@vercel/analytics/react';
import DefaultLayout from '../components/layout/DefaultLayout';
import { LanguageProvider } from '../contexts/LanguageContext';

function MyApp({ Component, pageProps }) {
	return (
		<LanguageProvider>
			<DefaultLayout>
				<Component {...pageProps} />
			</DefaultLayout>
			<Analytics />
		</LanguageProvider>
	);
}

export default MyApp;
