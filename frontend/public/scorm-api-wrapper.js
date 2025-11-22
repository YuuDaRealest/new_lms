/**
 * SCORM API Wrapper
 * Cung cấp SCORM API cho SCORM content trong iframe
 */

(function() {
    'use strict';

    // Get userId from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const userId = urlParams.get('userId');
    const apiUrl = window.parent.location.origin + '/api/v1/scorm/progress';

    // SCORM API Implementation
    const SCORM_API = {
        // Initialize
        Initialize: function(parameter) {
            console.log('SCORM Initialize called');
            return 'true';
        },

        // GetValue
        GetValue: function(element) {
            console.log('SCORM GetValue:', element);
            
            // Get progress from parent window (LMS)
            if (window.parent && window.parent.getScormProgress) {
                const progress = window.parent.getScormProgress();
                switch(element) {
                    case 'cmi.completion_status':
                        return progress.completionStatus || 'unknown';
                    case 'cmi.success_status':
                        return progress.successStatus || 'unknown';
                    case 'cmi.score.scaled':
                        return progress.scoreScaled != null ? progress.scoreScaled.toString() : '';
                    case 'cmi.location':
                        return progress.location || '';
                    case 'cmi.total_time':
                        return progress.totalTime || '00:00:00';
                    default:
                        return '';
                }
            }
            return '';
        },

        // SetValue
        SetValue: function(element, value) {
            console.log('SCORM SetValue:', element, '=', value);
            
            // Send progress to parent window (LMS)
            if (window.parent && window.parent.updateScormProgress) {
                const progress = {
                    userId: parseInt(userId),
                    courseId: window.parent.currentCourseId,
                    scormPackageId: window.parent.currentScormPackageId,
                };
                
                switch(element) {
                    case 'cmi.completion_status':
                        progress.completionStatus = value;
                        break;
                    case 'cmi.success_status':
                        progress.successStatus = value;
                        break;
                    case 'cmi.score.scaled':
                        progress.scoreScaled = parseFloat(value);
                        break;
                    case 'cmi.score.raw':
                        progress.scoreRaw = parseInt(value);
                        break;
                    case 'cmi.location':
                        progress.location = value;
                        break;
                    case 'cmi.session_time':
                        progress.sessionTime = value;
                        break;
                }
                
                window.parent.updateScormProgress(progress);
            }
            
            return 'true';
        },

        // Commit
        Commit: function(parameter) {
            console.log('SCORM Commit called');
            // Trigger save to backend
            if (window.parent && window.parent.commitScormProgress) {
                window.parent.commitScormProgress();
            }
            return 'true';
        },

        // Terminate
        Terminate: function(parameter) {
            console.log('SCORM Terminate called');
            // Final save
            if (window.parent && window.parent.commitScormProgress) {
                window.parent.commitScormProgress();
            }
            return 'true';
        },

        // GetLastError
        GetLastError: function() {
            return '0';
        },

        // GetErrorString
        GetErrorString: function(errorCode) {
            return '';
        },

        // GetDiagnostic
        GetDiagnostic: function(errorCode) {
            return '';
        }
    };

    // Expose SCORM API to window
    window.API = SCORM_API;
    window.API_1484_11 = SCORM_API; // SCORM 2004

    // SCORM API Discovery (for SCORM 1.2)
    if (window.parent && window.parent.API) {
        window.API = window.parent.API;
    } else if (window.top && window.top.API) {
        window.API = window.top.API;
    }

    console.log('SCORM API Wrapper loaded');
})();

