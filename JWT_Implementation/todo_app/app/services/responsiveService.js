class ResponsiveService {
  static success(res, data, message = "success") {
    return res.status(200).json({
      success: true,
      message,
      data,
    });
  }

  static error(res, message, status = 500) {
    return res.status(status).json({
      success: false,
      message,
    });
  }
}

module.exports = ResponsiveService;
