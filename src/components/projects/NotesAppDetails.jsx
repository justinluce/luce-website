import React from 'react';

export const NotesAppDetails = () => {
  return (
    <section className='projectDetails'>
      <h2 className='projectDetailsTitle'>Notes App</h2>
      <p className='projectDetailsSubtitle'>Inspired by Google Docs</p>
      <p>
        A full-stack document editor where multiple people can work on the same doc at once.
        Edits are broadcast live to everyone in the document through a C#/.NET SignalR server,
        while Firebase handles accounts and document storage.
      </p>
      <ul className='projectDetailsList'>
        <li>Account management and user authentication</li>
        <li>Create, edit, and delete documents</li>
        <li>Share documents with others and collaborate on the same doc</li>
        <li>Saved version history, so earlier versions can be restored</li>
      </ul>
      <p><strong>Built with:</strong> React, TypeScript, C#/.NET, SignalR, Firebase, Docker, Kubernetes</p>
      <div className='downloadLinks'>
        <a className='blueLink' href='https://github.com/justinluce/notes-app' target='_blank' rel='noopener noreferrer'>Github Repository</a>
      </div>
      <p className='projectDetailsSubtitle'>The live demo is currently offline.</p>
    </section>
  );
};
