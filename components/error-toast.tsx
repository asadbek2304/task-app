interface ErrorToastProps {
    message: string
}

const ErrorToast = ({message}: ErrorToastProps) => {
    return <div role="alert" className="p-2 rouned-md bg-red-500">
        <p className="text-white text-sm">{message}</p>
    </div>
}

export default ErrorToast;