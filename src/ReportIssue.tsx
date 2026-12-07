
import { useState, useRef, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
    ArrowLeft,
    MapPin,
    ImagePlus,
    Send,
    X,
    Loader2,
    Camera,
    CameraOff,
    AlertTriangle,
    CheckCircle2
} from 'lucide-react'

import {
    getReports,
    saveReports,
    createReport
} from './utils/reportStorage'

import type { Report } from './utils/reportStorage'

function ReportIssue() {
    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [category, setCategory] = useState('Road & Potholes')
    const [priority, setPriority] = useState('Medium')
    const [location, setLocation] = useState('')
    const [latitude, setLatitude] = useState<number | null>(null)
    const [longitude, setLongitude] = useState<number | null>(null)
    const [image, setImage] = useState<string | null>(null)
    const [loadingGPS, setLoadingGPS] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [cameraOpen, setCameraOpen] = useState(false)
    const [cameraLoading, setCameraLoading] = useState(false)
    const [error, setError] = useState('')
    const [duplicateReports, setDuplicateReports] = useState<Report[]>([])
    const [showDuplicateWarning, setShowDuplicateWarning] = useState(false)

    const fileRef = useRef<HTMLInputElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const streamRef = useRef<MediaStream | null>(null)

    const categories = [
        'Road & Potholes',
        'Garbage & Waste',
        'Water Leakage',
        'Drainage & Sewage',
        'Streetlights',
        'Public Safety',
        'Other'
    ]

    useEffect(() => {
        async function attachCamera() {
            const video = videoRef.current
            const stream = streamRef.current

            if (!cameraOpen || !video || !stream) return

            video.srcObject = stream

            try {
                await video.play()
            } catch (err) {
                console.error('Video playback error:', err)
                setError('Camera opened, but preview failed. Please try again.')
            }
        }

        attachCamera()
    }, [cameraOpen])

    useEffect(() => {
        return () => {
            streamRef.current?.getTracks().forEach(track => track.stop())
            streamRef.current = null
        }
    }, [])

    function startCamera() {
        setError('')
        setCameraLoading(true)

        navigator.mediaDevices?.getUserMedia({
            video: {
                facingMode: { ideal: 'environment' },
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        })
            .then(stream => {
                streamRef.current = stream
                setCameraOpen(true)
            })
            .catch(cameraError => {
                console.error('Camera error:', cameraError)

                const err = cameraError as DOMException

                if (err.name === 'NotAllowedError') {
                    setError('Camera permission denied. Allow camera access in browser site settings.')
                } else if (err.name === 'NotFoundError') {
                    setError('No camera was found on this device.')
                } else if (err.name === 'NotReadableError') {
                    setError('Camera is busy. Close other apps using the camera and try again.')
                } else {
                    setError(err.message || 'Unable to open camera. Check browser permissions.')
                }

                setCameraOpen(false)
            })
            .finally(() => setCameraLoading(false))
    }

    function stopCamera() {
        streamRef.current?.getTracks().forEach(track => track.stop())
        streamRef.current = null

        if (videoRef.current) {
            videoRef.current.srcObject = null
        }

        setCameraOpen(false)
    }

    function capturePhoto() {
        const video = videoRef.current

        if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
            setError('Camera is still loading. Wait until the preview appears, then capture.')
            return
        }

        const canvas = document.createElement('canvas')
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight

        const context = canvas.getContext('2d')

        if (!context) {
            setError('Unable to capture photo.')
            return
        }

        context.drawImage(video, 0, 0, canvas.width, canvas.height)

        canvas.toBlob(blob => {
            if (!blob) {
                setError('Photo capture failed. Please try again.')
                return
            }

            const reader = new FileReader()

            reader.onload = () => {
                if (typeof reader.result === 'string') {
                    setImage(reader.result)
                    setError('')
                    stopCamera()
                }
            }

            reader.onerror = () => setError('Unable to process captured photo.')
            reader.readAsDataURL(blob)
        }, 'image/jpeg', 0.75)
    }

    function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0]

        if (!file) return

        if (!file.type.startsWith('image/')) {
            setError('Please select a valid image file.')
            event.target.value = ''
            return
        }

        if (file.size > 8 * 1024 * 1024) {
            setError('Image must be smaller than 8 MB.')
            event.target.value = ''
            return
        }

        const reader = new FileReader()

        reader.onload = () => {
            if (typeof reader.result === 'string') {
                setImage(reader.result)
                setError('')
            }
        }

        reader.onerror = () => setError('Unable to read the selected image.')
        reader.readAsDataURL(file)
    }

    function getGPSLocation() {
        if (!navigator.geolocation) {
            setError('GPS is not supported by this browser.')
            return
        }

        setLoadingGPS(true)
        setError('')

        navigator.geolocation.getCurrentPosition(
            async position => {
                const lat = position.coords.latitude
                const lng = position.coords.longitude

                setLatitude(lat)
                setLongitude(lng)

                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
                    )

                    if (response.ok) {
                        const data = await response.json()
                        setLocation(data.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`)
                    } else {
                        setLocation(`${lat.toFixed(6)}, ${lng.toFixed(6)}`)
                    }
                } catch {
                    setLocation(`${lat.toFixed(6)}, ${lng.toFixed(6)}`)
                }

                setLoadingGPS(false)
            },
            gpsError => {
                setLoadingGPS(false)

                if (gpsError.code === gpsError.PERMISSION_DENIED) {
                    setError('Please allow location permission in your browser.')
                } else if (gpsError.code === gpsError.TIMEOUT) {
                    setError('GPS request timed out. Try again.')
                } else {
                    setError('Unable to detect your location.')
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        )
    }

    // Convert text into comparable words.
    function normalizeText(text: string): string[] {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .split(/\s+/)
            .filter(word => word.length > 2)
    }

    // Calculate similarity between two pieces of text.
    function calculateSimilarity(first: string, second: string): number {
        const firstWords = new Set(normalizeText(first))
        const secondWords = new Set(normalizeText(second))

        if (!firstWords.size || !secondWords.size) return 0

        const commonWords = [...firstWords].filter(word => secondWords.has(word))

        const score = commonWords.length /
            new Set([...firstWords, ...secondWords]).size

        return score
    }

    // Find possible duplicate reports.
    function findDuplicates(): Report[] {
        const existingReports = getReports()

        return existingReports.filter(report => {
            if (report.category !== category) return false

            const titleSimilarity = calculateSimilarity(title, report.title)

            const descriptionSimilarity = calculateSimilarity(
                description,
                report.description
            )

            const sameTitle = titleSimilarity >= 0.5
            const similarDescription = descriptionSimilarity >= 0.3

            return sameTitle || (titleSimilarity >= 0.25 && similarDescription)
        }).slice(0, 5)
    }

    function saveNewReport() {
        setSubmitting(true)

        const newReport = createReport({
            title: title.trim(),
            description: description.trim(),
            category,
            priority,
            location: location.trim(),
            status: 'Pending',
            createdAt: new Date().toISOString(),
            image,
            latitude,
            longitude
        })

        const saved = saveReports([
            newReport,
            ...getReports()
        ])

        setSubmitting(false)

        if (!saved) {
            setError('Unable to save report. Browser storage may be full.')
            return
        }

        setShowDuplicateWarning(false)
        navigate('/issues')
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError('')

        if (!title.trim() || !description.trim() || !location.trim()) {
            setError('Please fill in the title, description and location.')
            return
        }

        const duplicates = findDuplicates()

        if (duplicates.length > 0) {
            setDuplicateReports(duplicates)
            setShowDuplicateWarning(true)
            return
        }

        saveNewReport()
    }

    return (
        <div className="min-h-screen bg-[#07111f] px-5 py-10 text-white">
            <div className="mx-auto max-w-3xl">

                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400">
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>

                <div className="mt-8">
                    <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                        Community Reporting
                    </span>

                    <h1 className="mt-6 text-4xl font-bold">Report an Issue</h1>

                    <p className="mt-3 text-slate-400">
                        Help make your community better by reporting local problems.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-10 space-y-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 md:p-8"
                >
                    <div>
                        <label className="mb-2 block font-semibold">Issue Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={event => setTitle(event.target.value)}
                            placeholder="Example: Large pothole near bus stop"
                            maxLength={100}
                            required
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-emerald-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">Description</label>
                        <textarea
                            value={description}
                            onChange={event => setDescription(event.target.value)}
                            placeholder="Describe the problem and how it affects the community..."
                            rows={5}
                            maxLength={1000}
                            required
                            className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-emerald-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">Category</label>
                        <select
                            value={category}
                            onChange={event => setCategory(event.target.value)}
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-emerald-400"
                        >
                            {categories.map(item => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">Priority</label>
                        <select
                            value={priority}
                            onChange={event => setPriority(event.target.value)}
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-emerald-400"
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">Issue Location</label>
                        <textarea
                            value={location}
                            onChange={event => setLocation(event.target.value)}
                            placeholder="Enter the location of the issue"
                            rows={3}
                            required
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-emerald-400"
                        />

                        <button
                            type="button"
                            onClick={getGPSLocation}
                            disabled={loadingGPS}
                            className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-emerald-400 transition hover:bg-emerald-500/20 disabled:opacity-50"
                        >
                            {loadingGPS ? <Loader2 size={18} className="animate-spin" /> : <MapPin size={18} />}
                            {loadingGPS ? 'Detecting Location...' : 'Use My GPS Location'}
                        </button>

                        {latitude !== null && longitude !== null && (
                            <p className="mt-2 text-xs text-slate-500">
                                GPS: {latitude.toFixed(6)}, {longitude.toFixed(6)}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-3 block font-semibold">Issue Evidence Photo</label>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={cameraOpen ? stopCamera : startCamera}
                                disabled={cameraLoading}
                                className="flex items-center justify-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400 transition hover:bg-emerald-500/20 disabled:opacity-50"
                            >
                                {cameraLoading ? (
                                    <Loader2 size={22} className="animate-spin" />
                                ) : cameraOpen ? (
                                    <CameraOff size={22} />
                                ) : (
                                    <Camera size={22} />
                                )}

                                {cameraLoading ? 'Opening Camera...' : cameraOpen ? 'Stop Camera' : 'Open Live Camera'}
                            </button>

                            <button
                                type="button"
                                onClick={() => fileRef.current?.click()}
                                className="flex items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-950 p-4 text-slate-300 transition hover:border-emerald-400 hover:text-emerald-400"
                            >
                                <ImagePlus size={22} />
                                Upload Photo
                            </button>
                        </div>

                        <input
                            ref={fileRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                        />

                        {cameraOpen && (
                            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-700 bg-black">
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    className="max-h-[450px] w-full object-contain"
                                />

                                <div className="flex flex-wrap gap-3 p-4">
                                    <button
                                        type="button"
                                        onClick={capturePhoto}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-400 p-4 font-bold text-slate-950 hover:bg-emerald-300"
                                    >
                                        <Camera size={20} />
                                        Capture Photo
                                    </button>

                                    <button
                                        type="button"
                                        onClick={stopCamera}
                                        className="rounded-xl border border-slate-700 px-5 py-4 text-slate-300 hover:bg-slate-800"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}

                        {image && (
                            <div className="relative mt-5">
                                <img
                                    src={image}
                                    alt="Issue evidence preview"
                                    className="max-h-80 w-full rounded-xl border border-slate-700 bg-slate-950 object-contain"
                                />

                                <div className="mt-3 flex items-center justify-between">
                                    <p className="text-sm text-emerald-400">Evidence photo ready</p>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setImage(null)
                                            if (fileRef.current) fileRef.current.value = ''
                                        }}
                                        className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400 hover:bg-red-500/20"
                                    >
                                        <X size={16} />
                                        Remove Photo
                                    </button>
                                </div>
                            </div>
                        )}

                        <p className="mt-3 text-xs text-slate-500">
                            Capture a photo directly or upload an existing image.
                        </p>
                    </div>

                    {error && (
                        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-400 p-4 font-bold text-slate-950 transition hover:bg-emerald-300 disabled:opacity-50"
                    >
                        {submitting ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                        {submitting ? 'Submitting Report...' : 'Submit Report'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                    CivicSaati • Your Community. Your Voice. Your Saathi.
                </p>
            </div>

            {/* Duplicate Warning */}
            {showDuplicateWarning && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
                    <div className="w-full max-w-xl rounded-3xl border border-amber-500/30 bg-slate-900 p-6 shadow-2xl">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-amber-500/10 p-3 text-amber-400">
                                <AlertTriangle size={28} />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold">Possible Duplicate Found</h2>
                                <p className="text-sm text-slate-400">
                                    Similar reports already exist in this category.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 space-y-3">
                            {duplicateReports.map(report => (
                                <div key={report.id} className="rounded-xl border border-slate-700 bg-slate-950 p-4">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 size={16} className="text-amber-400" />
                                        <h3 className="font-semibold">{report.title}</h3>
                                    </div>

                                    <p className="mt-2 text-sm text-slate-400">
                                        {report.description}
                                    </p>

                                    <p className="mt-2 text-xs text-slate-500">
                                        {report.category} • {report.location}
                                    </p>

                                    <Link
                                        to={`/issues/${report.id}`}
                                        onClick={() => setShowDuplicateWarning(false)}
                                        className="mt-3 inline-block text-sm text-emerald-400 hover:text-emerald-300"
                                    >
                                        View existing report →
                                    </Link>
                                </div>
                            ))}
                        </div>

                        <p className="mt-5 text-sm text-slate-400">
                            Is this a different issue? You can still submit your report.
                        </p>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => setShowDuplicateWarning(false)}
                                className="flex-1 rounded-xl border border-slate-700 px-4 py-3 font-semibold text-slate-300 hover:bg-slate-800"
                            >
                                Review Report
                            </button>

                            <button
                                type="button"
                                onClick={saveNewReport}
                                disabled={submitting}
                                className="flex-1 rounded-xl bg-emerald-400 px-4 py-3 font-bold text-slate-950 hover:bg-emerald-300 disabled:opacity-50"
                            >
                                {submitting ? 'Submitting...' : 'Submit Anyway'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ReportIssue
