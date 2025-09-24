
















export const setAllListsData = (data: any, append = false, page = 1) => ({
    type: 'ALL_LISTS_DATA',
    payload: data,
    append,
    page,
});
