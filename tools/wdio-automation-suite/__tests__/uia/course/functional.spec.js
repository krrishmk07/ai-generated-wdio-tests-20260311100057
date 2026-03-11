import VideoEditingPage from '../pageobjects/videoEditing.page';
import VideoPlaybackPage from '../pageobjects/videoPlayback.page';
import TranscriptPage from '../pageobjects/transcript.page';

describe('Functional', () => {
    it('TC_FUNC_001: Instructors can add audio descriptions for specific timestamps', async () => {
        await VideoEditingPage.open();
        await VideoEditingPage.addAudioDescription('This is a description for timestamp 00:01:00', '00:01:00');
        await VideoEditingPage.saveAudioDescription();
        const result = await VideoEditingPage.getAudioDescriptionStatus();
        expect(result).toBe('Audio description is successfully added and saved for the specified timestamp');
    });

    it('TC_FUNC_002: Automatic conversion of typed descriptions into audio', async () => {
        await VideoEditingPage.open();
        await VideoEditingPage.convertDescriptionsToAudio();
        await VideoEditingPage.confirmConversion();
        const result = await VideoEditingPage.getConversionStatus();
        expect(result).toBe('Typed audio descriptions are converted into audio format successfully');
    });

    it('TC_FUNC_003: Instructors can preview and edit generated audio descriptions', async () => {
        await VideoEditingPage.open();
        await VideoEditingPage.previewAudioDescriptions();
        await VideoEditingPage.editAudioDescription('Updated description text');
        await VideoEditingPage.saveChanges();
        const result = await VideoEditingPage.getEditStatus();
        expect(result).toBe('Instructors can successfully preview and edit audio descriptions');
    });

    it('TC_FUNC_004: Students can enable or disable audio descriptions during playback', async () => {
        await VideoPlaybackPage.open();
        await VideoPlaybackPage.toggleAudioDescription();
        const playbackStatus = await VideoPlaybackPage.getPlaybackStatus();
        expect(playbackStatus).toContain('Audio descriptions are enabled or disabled based on the toggle state');
    });

    it('TC_FUNC_005: Video pauses during audio description playback', async () => {
        await VideoPlaybackPage.open();
        await VideoPlaybackPage.playVideoWithAudioDescriptions();
        await VideoPlaybackPage.triggerAudioDescription();
        const playbackState = await VideoPlaybackPage.getPlaybackState();
        expect(playbackState).toBe('Video playback pauses while the audio description plays and resumes afterward');
    });

    it('TC_FUNC_006: Students can read audio description text in the transcript', async () => {
        await TranscriptPage.open();
        const audioDescriptionText = await TranscriptPage.getAudioDescriptionText();
        expect(audioDescriptionText).toContain('Students can view audio description text within the transcript');
    });

    it('TC_FUNC_007: System synchronizes transcript entries with video timestamps', async () => {
        await VideoPlaybackPage.open();
        await VideoPlaybackPage.playVideo();
        const transcriptStatus = await TranscriptPage.getTranscriptStatus();
        expect(transcriptStatus).toBe('Transcript entries are synchronized accurately with the video playback');
    });

    it('TC_FUNC_008: Download functionality includes audio descriptions', async () => {
        await VideoPlaybackPage.open();
        await VideoPlaybackPage.downloadVideoWithTranscript();
        await VideoPlaybackPage.includeAudioDescriptions();
        const downloadStatus = await VideoPlaybackPage.getDownloadStatus();
        expect(downloadStatus).toBe('Downloaded content includes the selected audio description track');
    });
});