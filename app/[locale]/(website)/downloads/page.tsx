import DownloadsHero from '@/components/website/downloads/DownloadsHero';
import DownloadsProspectus from '@/components/website/downloads/DownloadsProspectus';
import DownloadsGovernmentBrief from '@/components/website/downloads/DownloadsGovernmentBrief';
import DownloadsApplicationChecklist from '@/components/website/downloads/DownloadsApplicationChecklist';
import Reachout from '@/components/website/legals/Reachout';

const Downloads = () => {
	return (
		<div className=''>
			<DownloadsHero />
			<DownloadsProspectus />
			<DownloadsGovernmentBrief />
			<DownloadsApplicationChecklist />
			<Reachout
				title='Need Something Else?'
				text='If you need any other documents or have any questions, please reach out to us and we will be happy to assist you.'
				position='left'
				background='linen'
			/>
		</div>
	);
};

export default Downloads;
