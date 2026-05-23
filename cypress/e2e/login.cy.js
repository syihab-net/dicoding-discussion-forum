/**
 * Skenario pengujian:
 * - Pengguna dapat login dan diarahkan ke halaman utama ketika kredensial valid.
 */
describe('Login flow', () => {
  it('should login successfully and redirect to threads page', () => {
    cy.intercept('POST', 'https://forum-api.dicoding.dev/v1/login', {
      statusCode: 200,
      body: {
        status: 'success',
        data: {
          token: 'mock-token',
        },
      },
    }).as('loginRequest');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/users/me', {
      statusCode: 200,
      body: {
        status: 'success',
        data: {
          user: {
            id: 'user-1',
            name: 'Ahmad Sihabudin',
            email: 'ahmad@example.com',
            avatar: 'https://example.com/avatar.png',
          },
        },
      },
    }).as('profileRequest');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/threads', {
      statusCode: 200,
      body: {
        status: 'success',
        data: {
          threads: [
            {
              id: 'thread-1',
              title: 'Thread pertama',
              body: '<p>Isi thread pertama</p>',
              category: 'react',
              createdAt: '2026-05-20T00:00:00.000Z',
              ownerId: 'user-1',
              totalComments: 0,
              upVotesBy: [],
              downVotesBy: [],
            },
          ],
        },
      },
    }).as('threadsRequest');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/users', {
      statusCode: 200,
      body: {
        status: 'success',
        data: {
          users: [
            {
              id: 'user-1',
              name: 'Ahmad Sihabudin',
              email: 'ahmad@example.com',
              avatar: 'https://example.com/avatar.png',
            },
          ],
        },
      },
    }).as('usersRequest');

    cy.visit('/login');
    cy.get('#email').type('ahmad@example.com');
    cy.get('#password').type('rahasia');
    cy.contains('button', 'Masuk').click();

    cy.wait('@loginRequest');
    cy.wait('@profileRequest');
    cy.wait('@threadsRequest');
    cy.wait('@usersRequest');

    cy.location('pathname').should('eq', '/');
    cy.contains('Bagikan sesuatu').should('be.visible');
    cy.contains('Thread pertama').should('be.visible');
  });
});
