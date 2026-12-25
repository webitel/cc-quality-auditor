import { flushPromises, shallowMount } from '@vue/test-utils';
import { AuditFormsAPI } from '@webitel/api-services/api';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ref } from 'vue';

import OpenedScorecard from '../opened-scorecard.vue';

const save = vi.fn();
const modelValue = ref();
const isNew = ref(false);
const isAnyFieldEdited = ref(true);
const hasCreateAccess = ref(true);

vi.mock('@webitel/api-services/api', () => ({
	AuditFormsAPI: {
		add: vi.fn(),
	},
}));

vi.mock('@webitel/ui-datalist/card', () => ({
	useCardComponent: () => ({
		modelValue,
		debouncedIsLoading: ref(false),
		originalItemInstance: ref(),
		isNew,
		saveText: ref('Save'),
		hasValidationErrors: ref(false),
		isAnyFieldEdited,
		validationFields: ref({}),
		save,
	}),
	useCardTabs: () => ({
		currentTab: ref(),
		changeTab: vi.fn(),
	}),
}));

vi.mock('@webitel/ui-sdk/composables', () => ({
	useClose: () => ({
		close: vi.fn(),
	}),
}));

vi.mock('@webitel/ui-sdk/modules/SaveCopy', () => ({
	useSaveCopy: (onSave: () => unknown) => ({
		saveOptions: [],
		saveCopy: onSave,
	}),
}));

vi.mock('vue-i18n', () => ({
	useI18n: () => ({
		t: (key: string) => key,
	}),
}));

vi.mock('../../../../app/composables/useUserAccessControl', () => ({
	useUserAccessControl: () => ({
		disableUserInput: ref(false),
		hasCreateAccess,
	}),
}));

vi.mock('../../../error-pages/composable/useErrorRedirectHandler', () => ({
	useErrorRedirectHandler: () => ({
		handleError: vi.fn(),
	}),
}));

vi.mock('../../stores', () => ({
	useScorecardsCardStore: vi.fn(),
}));

const submitForm = async () => {
	const wrapper = shallowMount(OpenedScorecard, {
		global: {
			stubs: {
				'wt-page-wrapper': {
					template: '<div><slot name="main" /></div>',
				},
				'router-view': true,
			},
		},
	});
	await wrapper.find('form').trigger('submit');
	await flushPromises();
};

describe('opened-scorecard form submit', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		modelValue.value = {
			id: '1',
			editable: false,
		};
		isNew.value = false;
		isAnyFieldEdited.value = true;
		hasCreateAccess.value = true;
	});

	it('creates a copy of a used scorecard instead of updating it', async () => {
		await submitForm();

		expect(AuditFormsAPI.add).toHaveBeenCalledWith({
			itemInstance: modelValue.value,
		});
		expect(save).not.toHaveBeenCalled();
	});

	it('does not copy a used scorecard without create access', async () => {
		hasCreateAccess.value = false;

		await submitForm();

		expect(AuditFormsAPI.add).not.toHaveBeenCalled();
		expect(save).not.toHaveBeenCalled();
	});

	it('does nothing when no field was edited', async () => {
		isAnyFieldEdited.value = false;

		await submitForm();

		expect(AuditFormsAPI.add).not.toHaveBeenCalled();
		expect(save).not.toHaveBeenCalled();
	});

	it('saves an editable scorecard in place', async () => {
		modelValue.value = {
			id: '1',
			editable: true,
		};

		await submitForm();

		expect(save).toHaveBeenCalled();
		expect(AuditFormsAPI.add).not.toHaveBeenCalled();
	});
});
