import AudioDescriptionPage from '../pageobjects/audioDescription.page.js';
import VideoPage from '../pageobjects/video.page.js';

describe('Edge Cases', () => {
    it('TC_EDGE_001: Instructors adding audio descriptions with special characters', async () => {
        await AudioDescriptionPage.navigateToAudioDescriptions();
        await AudioDescriptionPage.enterDescription('Special characters: !@#$%^&*()_+');
        await AudioDescriptionPage.saveDescription();
        await expect(AudioDescriptionPage.getSuccessMessage()).toBeDisplayed();
    });

    it('TC_EDGE_002: Students enabling audio descriptions on mobile devices', async () => {
        await VideoPage.openVideoOnMobile();
        await VideoPage.enableAudioDescriptions();
        await expect(VideoPage.getAudioDescriptionStatus()).toBe('enabled');
    });

    it('TC_EDGE_003: Instructors adding multiple audio descriptions for overlapping timestamps', async () => {
        await AudioDescriptionPage.navigateToAudioDescriptions();
        await AudioDescriptionPage.addAudioDescriptionWithTimestamp('Description 1', '00:00:00', '00:00:10');
        await AudioDescriptionPage.addAudioDescriptionWithTimestamp('Description 2', '00:00:05', '00:00:15');
        await AudioDescriptionPage.saveDescriptions();
        await expect(AudioDescriptionPage.getSuccessMessage()).toBeDisplayed();
    });

    it('TC_EDGE_004: Students toggling audio descriptions multiple times', async () => {
        await VideoPage.playVideo();
        for (let i = 0; i < 5; i++) {
            await VideoPage.toggleAudioDescriptions();
        }
        await expect(VideoPage.getAudioDescriptionToggleStatus()).toBe('consistent');
    });

    it('TC_EDGE_005: Instructors editing audio descriptions after conversion', async () => {
        await AudioDescriptionPage.navigateToAudioDescriptions();
        await AudioDescriptionPage.editAudioDescription('Existing Description');
        await AudioDescriptionPage.saveChanges();
        await expect(AudioDescriptionPage.getSuccessMessage()).toBeDisplayed();
    });

    it('TC_EDGE_006: Students attempting to view audio descriptions without audio', async () => {
        await VideoPage.playVideoWithAudioDescriptions();
        await VideoPage.muteAudio();
        await expect(VideoPage.getTranscriptText()).toContain('Audio description text');
    });

    it('TC_EDGE_007: Instructors adding audio descriptions with long texts', async () => {
        await AudioDescriptionPage.navigateToAudioDescriptions();
        await AudioDescriptionPage.enterDescription('This is a very long audio description that exceeds the usual length expectations and should be saved without any truncation issues.');
        await AudioDescriptionPage.saveDescription();
        await expect(AudioDescriptionPage.getSuccessMessage()).toBeDisplayed();
    });

    it('TC_EDGE_008: Students using different browsers for audio descriptions', async () => {
        const browsers = ['chrome', 'firefox', 'safari'];
        for (const browser of browsers) {
            await browser.url('video-url');
            await VideoPage.enableAudioDescriptions();
            await expect(VideoPage.getAudioDescriptionStatus()).toBe('enabled');
        }
    });
});