export function filterPreviewStories(stories, search = '') {
  const storyId = new URLSearchParams(search).get('previewStory');
  return storyId ? stories.filter(story => story.id === storyId) : stories;
}
