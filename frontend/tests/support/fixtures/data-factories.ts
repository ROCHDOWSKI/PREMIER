import { faker } from '@faker-js/faker';

export const DataFactories = {
  createPatient(overrides = {}) {
    return {
      resourceType: 'Patient',
      id: faker.string.uuid(),
      name: [
        {
          family: faker.person.lastName(),
          given: [faker.person.firstName()],
        },
      ],
      ...overrides,
    };
  },
  createEncounter(overrides = {}) {
    return {
      resourceType: 'Encounter',
      id: faker.string.uuid(),
      status: 'planned',
      subject: {
        reference: `Patient/${faker.string.uuid()}`,
      },
      ...overrides,
    };
  },
};
