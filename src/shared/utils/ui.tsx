export const renderLoader = () => (
    <div className="d-flex justify-content-center my-5">
        <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
    </div>
);

export const renderAlert = (message: string) => (
    <div className="alert alert-warning text-center" role="alert">
        {message}
    </div>
);
