export default {
  notifications: {
    liebiao: {
      created: {
        success: 'List created',
        failed: 'Failed to create list'
      },
      edited: {
        success: 'List updated',
        failed: 'Failed to update list'
      },
      copied: {
        success: 'List name copied',
        failed: 'Failed to copy list name'
      },
      deleted: {
        success: {
          singular: 'List deleted',
          plural: 'Lists deleted'
        },
        failed: {
          singular: 'Failed to delete list',
          plural: 'Failed to delete lists'
        }
      }
    }
  },
  errors: {
    failedNewParentDeleted: 'Failed to create list. The parent list does not exists.',
    failedEditLiebiaoDeleted: 'Failed to edit list. The list does not exists.'
  },
  titles: {
    list: 'Lists',
    list_count: 'Lists ({0})',
    select_lists: 'Select lists',
    create_list: 'New list',
    copy_list: 'Copy list',
    edit_list: 'Edit list',
    delete_list: 'Delete list',
    empty_list: 'Empty list',
    view_list: 'List',
    convert_list: 'Convert list',
    transfer_list: 'Transfer list'
  },
  subtitles: {
    personal: 'Your personal vocabulary lists',
    premade: 'Premade vocabulary lists',
    shared: 'Shared user vocabulary lists'
  },
  tree: {
    no_nodes: 'You do not have any lists.'
  },
  labels: {
    acsending: 'Ascending',
    descending: 'Descending',
    created_at: 'Date created',
    list_name: 'List name',
    vocab_count: 'Vocabulary count',
    times_quizzed: 'Times quizzed'
  }
}
