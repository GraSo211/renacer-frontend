export const generatePaginationNumbers = (currentPage: number, totalPages:number) => {


    if(totalPages <= 5){
        return Array.from({length:totalPages}, (_, i) => i)
    }

    if(currentPage <= 2){
        return [0,1,"...",totalPages-2, totalPages-1]
    }

    if(currentPage >= totalPages-3){
        return [0,1,"...",totalPages-3, totalPages-2]
    }

    return [
        0, "...", currentPage-1, currentPage, currentPage+1, "...", totalPages
    ]
}