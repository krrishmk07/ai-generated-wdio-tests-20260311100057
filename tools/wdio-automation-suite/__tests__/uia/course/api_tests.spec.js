import { audioDescriptionAPI } from '../pageobjects/audioDescriptionAPI.page';

describe('Api Tests', () => {
    it('TC_API_001: API to add audio descriptions returns success', async () => {
        const response = await audioDescriptionAPI.addAudioDescription(validData);
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
    });

    it('TC_API_002: API to retrieve audio descriptions returns correct data', async () => {
        const response = await audioDescriptionAPI.getAudioDescriptions(videoId);
        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedAudioDescriptions);
    });

    it('TC_API_003: API to update audio descriptions returns success', async () => {
        const response = await audioDescriptionAPI.updateAudioDescription(audioDescriptionId, updatedData);
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
    });

    it('TC_API_004: API to delete audio descriptions returns success', async () => {
        const response = await audioDescriptionAPI.deleteAudioDescription(audioDescriptionId);
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
    });

    it('TC_API_005: API to handle invalid audio description ID gracefully', async () => {
        const response = await audioDescriptionAPI.getAudioDescriptionById(invalidId);
        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Invalid ID');
    });

    it('TC_API_006: API to retrieve audio descriptions without authentication fails', async () => {
        const response = await audioDescriptionAPI.getAudioDescriptionsWithoutAuth();
        expect(response.status).toBe(401);
        expect(response.body.error).toBe('Authentication required');
    });

    it('TC_API_007: API to validate audio description text format', async () => {
        const response = await audioDescriptionAPI.addAudioDescription(invalidTextFormatData);
        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid text format');
    });

    it('TC_API_008: API to check audio description conversion status', async () => {
        const response = await audioDescriptionAPI.getConversionStatus(conversionId);
        expect(response.status).toBe(200);
        expect(response.body.status).toBe(currentStatus);
    });
});