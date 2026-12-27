// Selected requirement specification samples. Vietnamese is the canonical source.
const requirementStories = [
  {
    "id": "AI-US-001",
    "title": {
      "en": "Initialize Flower Customization Request",
      "vi": "Khởi tạo mẫu hoa"
    },
    "statement": {
      "en": "As a signed-in customer, I want to initialize a flower customization request from a selected Combo and configure options such as Size, bouquet style, Mockup, wrapping paper, and ribbon, so that all inputs are saved as the basis for later AI flower design generation.",
      "vi": "Là một khách hàng đã đăng nhập, tôi muốn khởi tạo yêu cầu tạo mẫu hoa từ một Combo đã chọn và cấu hình các lựa chọn như Size, kiểu bó, Mockup, giấy gói, ruy băng, để lưu lại đầy đủ đầu vào làm cơ sở cho AI tạo mẫu hoa sau này."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The customer has selected a Size.",
          "vi": "Khách hàng đã chọn một Size."
        },
        "when": {
          "en": "The system loads the Combo configuration for the Size.",
          "vi": "Hệ thống tải cấu hình Combo theo Size."
        },
        "then": {
          "en": "The system must display the valid Combo configuration options configured by the store.",
          "vi": "Hệ thống phải hiển thị các lựa chọn cấu hình Combo hợp lệ theo cấu hình của cửa hàng."
        },
        "and": [
          {
            "en": "Options may include increasing the quantity of the source flower combo or combining one or more other Combos.",
            "vi": "Các lựa chọn có thể gồm tăng số lượng Combo nguồn hoặc kết hợp thêm một hay nhiều Combo khác."
          }
        ]
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The customer has selected a Size configured to allow an increase in the source flower combo quantity.",
          "vi": "Khách hàng đã chọn một Size có cấu hình cho phép tăng số lượng Combo nguồn."
        },
        "when": {
          "en": "The customer selects the option to increase the source flower combo quantity.",
          "vi": "Khách hàng chọn phương án tăng số lượng Combo nguồn."
        },
        "then": {
          "en": "The system must record the source flower combo and the corresponding quantity according to the Size configuration.",
          "vi": "Hệ thống phải ghi nhận Combo nguồn và số lượng tương ứng theo cấu hình Size."
        },
        "and": [
          {
            "en": "The source flower combo quantity must not exceed the limit configured by the store for the selected Size.",
            "vi": "Số lượng Combo nguồn không được vượt quá cấu hình mà cửa hàng cho phép đối với Size đã chọn."
          }
        ]
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The customer has selected a Size configured to allow other Combos to be combined.",
          "vi": "Khách hàng đã chọn một Size có cấu hình cho phép kết hợp Combo khác."
        },
        "when": {
          "en": "The customer selects the option to combine other Combos.",
          "vi": "Khách hàng chọn phương án kết hợp Combo khác."
        },
        "then": {
          "en": "The system must allow the customer to select a Combo from the list configured by the store for that Size.",
          "vi": "Hệ thống phải cho phép khách hàng chọn Combo kết hợp trong danh sách được cửa hàng cấu hình cho Size đó."
        },
        "and": [
          {
            "en": "The number of combined Combos must not exceed the limit configured by the store for the selected Size.",
            "vi": "Số lượng Combo được kết hợp không được vượt quá giới hạn mà cửa hàng cấu hình cho Size đã chọn."
          }
        ]
      },
      {
        "id": "AC-004",
        "given": {
          "en": "The customer has entered all valid information and selected the Size, Combo configuration for the Size, bouquet style, Mockup, wrapping paper, and ribbon.",
          "vi": "Khách hàng đã nhập đầy đủ thông tin hợp lệ và đã chọn Size, cấu hình Combo theo Size, kiểu bó, Mockup, giấy gói và ruy băng."
        },
        "when": {
          "en": "The customer selects “Complete”.",
          "vi": "Khách hàng chọn “Hoàn thành”."
        },
        "then": {
          "en": "The system must recheck the availability of all selected data.",
          "vi": "Hệ thống phải kiểm tra lại trạng thái khả dụng của toàn bộ dữ liệu đã chọn."
        },
        "and": [
          {
            "en": "If any data is no longer available, the system must not create the flower customization request.",
            "vi": "Nếu có dữ liệu không còn khả dụng, hệ thống không được tạo yêu cầu tạo mẫu hoa."
          }
        ]
      },
      {
        "id": "AC-005",
        "given": {
          "en": "The flower customization request is created successfully.",
          "vi": "Yêu cầu tạo mẫu hoa được tạo thành công."
        },
        "when": {
          "en": "The system saves the flower customization request.",
          "vi": "Hệ thống lưu yêu cầu tạo mẫu hoa."
        },
        "then": {
          "en": "The flower customization request must have the initial status Draft.",
          "vi": "Yêu cầu tạo mẫu hoa phải có trạng thái ban đầu là Bản nháp."
        },
        "and": [
          {
            "en": "The system must not automatically transition to the AI generation status.",
            "vi": "Hệ thống không được tự động chuyển sang trạng thái tạo AI."
          }
        ]
      }
    ]
  },
  {
    "id": "AI-US-002",
    "title": {
      "en": "Generate Customized Flower Image Using AI",
      "vi": "Khách hàng tạo mẫu hoa bằng AI"
    },
    "statement": {
      "en": "As a signed-in customer with a flower customization request, I want to use AI to generate a flower design image based on the initialized request, so that I can visualize the result before deciding whether to download it, add it to the cart, or place an order.",
      "vi": "Là một khách hàng đã đăng nhập và có yêu cầu tạo mẫu hoa, tôi muốn sử dụng AI để tạo ra hình ảnh mẫu hoa dựa trên yêu cầu tạo mẫu hoa đã khởi tạo, giúp tôi hình dung kết quả trước khi quyết định tải xuống, thêm vào giỏ hàng hoặc đặt hàng."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The customer is on a screen with AI flower design generation functionality.",
          "vi": "Khách hàng đang ở màn hình có chức năng tạo mẫu hoa bằng AI."
        },
        "when": {
          "en": "The customer selects \"Generate AI bouquet now\" or \"Regenerate\".",
          "vi": "Khách hàng ấn chọn \"Tạo bó hoa AI ngay\" hoặc \"Tạo lại\"."
        },
        "then": {
          "en": "The system must check the remaining daily AI generation credits before accepting the request.",
          "vi": "Hệ thống phải kiểm tra số lượt AI còn lại trong ngày trước khi chấp nhận request."
        },
        "and": [
          {
            "en": "If the customer has no daily AI generation credits remaining, the system must not create a new AI Job.",
            "vi": "Nếu khách hàng không còn lượt AI trong ngày, hệ thống không được tạo job AI mới."
          }
        ]
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The system has collected all input data.",
          "vi": "Hệ thống đã thu thập đầy đủ dữ liệu đầu vào."
        },
        "when": {
          "en": "The system constructs the input to send to AI.",
          "vi": "Hệ thống xây dựng nội dung đầu vào gửi sang AI."
        },
        "then": {
          "en": "The system must apply the following priority order: selected Combo configuration by Size > Size > bouquet style > Mockup > wrapping paper and ribbon.",
          "vi": "Hệ thống phải áp dụng thứ tự ưu tiên: cấu hình Combo đã chọn theo Size > Size > kiểu bó > Mockup > giấy gói và ruy băng."
        },
        "and": [
          {
            "en": "The input must include the selected flower components, quantities, bouquet style, and layout or setting from the input data and selected Mockup.",
            "vi": "Đầu vào phải bao gồm thành phần hoa, số lượng, kiểu bó và bố cục hoặc bối cảnh từ dữ liệu đầu vào và Mockup đã chọn."
          },
          {
            "en": "The AI image is illustrative only and must not be used as official data to determine the components or material quantities of the flower customization request.",
            "vi": "Ảnh AI chỉ mang tính chất minh họa và không được sử dụng làm dữ liệu chính thức để xác định thành phần hoặc số lượng nguyên vật liệu của yêu cầu tạo mẫu hoa."
          }
        ]
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The flower customization request already has an AI Job in Generating status.",
          "vi": "Yêu cầu tạo mẫu hoa đã có một AI Job đang ở trạng thái \"Đang tạo\"."
        },
        "when": {
          "en": "The system receives one or more additional generate requests for the same request, including concurrent requests from multiple tabs or clients.",
          "vi": "Hệ thống nhận thêm một hoặc nhiều request generate cho cùng yêu cầu, kể cả request đồng thời từ nhiều tab hoặc client."
        },
        "then": {
          "en": "The system must not create a new AI Job.",
          "vi": "Hệ thống không được tạo AI Job mới."
        },
        "and": [
          {
            "en": "At any time, a flower customization request may have at most 01 AI Job processing.",
            "vi": "Tại mọi thời điểm, một yêu cầu tạo mẫu hoa chỉ được có tối đa 01 AI Job đang xử lý."
          },
          {
            "en": "Rejected requests must not deduct additional AI generation credits.",
            "vi": "Các request bị từ chối không được trừ thêm lượt AI."
          },
          {
            "en": "The Generate button is disabled after the first click while the request is processing.",
            "vi": "Nút Tạo được vô hiệu hóa sau lần nhấn đầu tiên trong khi yêu cầu đang được xử lý."
          }
        ]
      },
      {
        "id": "AC-004",
        "given": {
          "en": "The AI request has been accepted and 01 AI generation credit has been deducted.",
          "vi": "Request AI đã được chấp nhận và đã trừ 01 lượt AI."
        },
        "when": {
          "en": "AI returns a valid output image.",
          "vi": "AI trả về một ảnh kết quả hợp lệ."
        },
        "then": {
          "en": "The system saves exactly 01 flower design image for that generation.",
          "vi": "Hệ thống lưu đúng 01 ảnh mẫu hoa cho lần generate đó."
        },
        "and": [
          {
            "en": "The system creates exactly 01 History item for the generation.",
            "vi": "Hệ thống tạo đúng 01 History item cho lần generate."
          },
          {
            "en": "The AI Job is updated to Generated.",
            "vi": "AI job được cập nhật thành \"Đã tạo\"."
          },
          {
            "en": "The system does not refund the deducted AI generation credit.",
            "vi": "Hệ thống không hoàn lại lượt AI đã trừ."
          }
        ]
      },
      {
        "id": "AC-005",
        "given": {
          "en": "The AI request has been accepted and 1 AI generation credit has been deducted.",
          "vi": "Request AI đã được chấp nhận và đã trừ 1 lượt AI."
        },
        "when": {
          "en": "The Job still fails after all automatic retries.",
          "vi": "Job vẫn thất bại sau khi hoàn tất các lần tự động thử lại."
        },
        "then": {
          "en": "The system must refund exactly 1 AI generation credit.",
          "vi": "Hệ thống phải hoàn lại đúng 1 lượt AI."
        },
        "and": [
          {
            "en": "No History item is created.",
            "vi": "Không tạo History item."
          },
          {
            "en": "Each Job may receive a credit refund at most once.",
            "vi": "Mỗi job chỉ được hoàn lượt tối đa một lần."
          }
        ]
      },
      {
        "id": "AC-006",
        "given": {
          "en": "The AI Job for the current generation is in Generating status.",
          "vi": "AI job của lần generate hiện tại đang ở trạng thái \"Đang tạo\"."
        },
        "when": {
          "en": "The customer reloads or leaves the page.",
          "vi": "Khách hàng reload hoặc rời khỏi trang."
        },
        "then": {
          "en": "The AI Job must continue processing.",
          "vi": "Job AI vẫn phải tiếp tục xử lý."
        },
        "and": [
          {
            "en": "When the customer returns, the system must display the correct current status or final result.",
            "vi": "Khi khách hàng quay lại, hệ thống phải hiển thị đúng trạng thái hiện tại hoặc kết quả cuối cùng."
          }
        ]
      },
      {
        "id": "AC-007",
        "given": {
          "en": "The AI request has been accepted and 1 AI generation credit has been deducted.",
          "vi": "Request AI đã được chấp nhận và đã trừ 1 lượt AI."
        },
        "when": {
          "en": "The AI service fails, returns no valid image, or the system cannot save the result.",
          "vi": "AI service lỗi, không trả ảnh hợp lệ hoặc hệ thống không lưu được kết quả."
        },
        "then": {
          "en": "The system automatically retries at most 2 times within the same Job.",
          "vi": "Hệ thống tự động thử lại tối đa 2 lần trong cùng job."
        },
        "and": [
          {
            "en": "No additional AI generation credits are deducted and the AI Job remains in Generating status.",
            "vi": "Không trừ thêm lượt AI và AI Job tiếp tục giữ trạng thái \"Đang tạo\"."
          },
          {
            "en": "If the Job still fails after the retries, its status changes to Failed. Refund and History behavior follow AC-005.",
            "vi": "Nếu Job vẫn thất bại sau các lần thử lại, trạng thái chuyển thành Lỗi. Việc hoàn lượt và tạo History tuân theo AC-005."
          }
        ]
      },
      {
        "id": "AC-008",
        "given": {
          "en": "An AI flower design Job is processing for a request that passed validation and has a saved snapshot of source data.",
          "vi": "AI Job tạo mẫu hoa đang được xử lý cho một yêu cầu đã validate thành công và đã lưu snapshot dữ liệu nguồn."
        },
        "when": {
          "en": "An Admin soft-deletes, marks Inactive, or makes a source data item unavailable while the AI Job is processing.",
          "vi": "Admin xóa mềm, chuyển Inactive hoặc ngừng khả dụng một dữ liệu nguồn trong lúc AI Job đang xử lý."
        },
        "then": {
          "en": "The system continues the AI Job using the data recorded when the request was accepted.",
          "vi": "Hệ thống vẫn tiếp tục AI Job theo dữ liệu đã được ghi nhận tại thời điểm request được chấp nhận."
        },
        "and": [
          {
            "en": "If AI generates a valid output image, the system still adds the logo, saves the result image, and creates exactly 01 History item.",
            "vi": "Nếu AI tạo được ảnh output hợp lệ, hệ thống vẫn gắn logo, lưu ảnh kết quả và tạo đúng 01 History item."
          },
          {
            "en": "For a successful Job, the system retains the credit deduction. If the Job fails after retries, the refund follows AC-005 and AC-007.",
            "vi": "Nếu Job thành công, hệ thống giữ nguyên lượt đã trừ. Nếu Job thất bại sau retry, việc hoàn lượt tuân theo AC-005 và AC-007."
          }
        ]
      }
    ]
  },
  {
    "id": "CARD-US-001",
    "title": {
      "en": "Configure Greeting Card at Checkout",
      "vi": "Khách hàng cấu hình thiệp tại Checkout"
    },
    "statement": {
      "en": "As a signed-in customer, I want to configure a greeting card at Checkout, so that I can select the card type and provide the card content required for the order before payment.",
      "vi": "Là một khách hàng đã đăng nhập, tôi muốn cấu hình thiệp tại Checkout, để lựa chọn loại thiệp và cung cấp nội dung thiệp cần thiết cho đơn hàng trước khi thanh toán."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The Checkout is valid and belongs to the current customer.",
          "vi": "Checkout hợp lệ và thuộc khách hàng hiện tại."
        },
        "when": {
          "en": "The customer selects \"No greeting card\".",
          "vi": "Khách hàng chọn \"Không có thiệp\"."
        },
        "then": {
          "en": "The system does not require greeting card information.",
          "vi": "Hệ thống không yêu cầu nhập thông tin thiệp."
        },
        "and": [
          {
            "en": "The system does not add a greeting card charge.",
            "vi": "Hệ thống không tính thêm giá thiệp."
          },
          {
            "en": "The system allows the customer to continue Checkout.",
            "vi": "Hệ thống cho phép khách hàng tiếp tục Checkout."
          }
        ]
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The Checkout is valid and the customer has selected \"With greeting card\".",
          "vi": "Checkout hợp lệ và khách hàng đã chọn \"Có thiệp\"."
        },
        "when": {
          "en": "The customer selects \"Free greeting card\" and enters valid greeting card content.",
          "vi": "Khách hàng chọn \"Thiệp Miễn phí\" và nhập Nội dung thiệp hợp lệ."
        },
        "then": {
          "en": "The system saves the Free greeting card information to Checkout.",
          "vi": "Hệ thống lưu thông tin Thiệp Miễn phí vào Checkout."
        },
        "and": [
          {
            "en": "The system does not require Sender or Recipient.",
            "vi": "Hệ thống không yêu cầu Người gửi hoặc Người nhận."
          },
          {
            "en": "The system does not apply a Size price or Custom greeting card surcharge.",
            "vi": "Hệ thống không áp dụng giá Size hoặc phụ phí của Thiệp Custom."
          },
          {
            "en": "The system allows the customer to continue Checkout.",
            "vi": "Hệ thống cho phép khách hàng tiếp tục Checkout."
          }
        ]
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The Checkout is valid and the customer has selected \"Custom greeting card\".",
          "vi": "Checkout hợp lệ và khách hàng đã chọn \"Thiệp Custom\"."
        },
        "when": {
          "en": "The customer selects the \"Print\" format, Size, Card Template, and valid greeting card content.",
          "vi": "Khách hàng chọn hình thức \"In\", Size, Mẫu thiệp và Nội dung thiệp hợp lệ."
        },
        "then": {
          "en": "The system sets the greeting card price to the price of the selected Size.",
          "vi": "Hệ thống xác định giá thiệp bằng giá của Size được chọn."
        },
        "and": [
          {
            "en": "The system saves the Printed greeting card configuration to Checkout.",
            "vi": "Hệ thống lưu cấu hình Thiệp Custom dạng In vào Checkout."
          },
          {
            "en": "The system does not generate a card image or call AI at this step.",
            "vi": "Hệ thống không tạo ảnh thiệp và không gọi AI tại bước này."
          }
        ]
      },
      {
        "id": "AC-004",
        "given": {
          "en": "The Checkout is valid and the customer has selected \"Custom greeting card\".",
          "vi": "Checkout hợp lệ và khách hàng đã chọn \"Thiệp Custom\"."
        },
        "when": {
          "en": "The customer selects the \"Handwritten\" format, Size, Card Template, and valid greeting card content.",
          "vi": "Khách hàng chọn hình thức \"Viết tay\", Size, Mẫu thiệp và Nội dung thiệp hợp lệ."
        },
        "then": {
            "en": "The system counts the words in the greeting card content.",
            "vi": "Hệ thống đếm số từ trong nội dung thiệp."
        },
        "and": [
          {
            "en": "The system identifies the Active handwriting surcharge configuration corresponding to the word count.",
            "vi": "Hệ thống xác định cấu hình phụ phí viết tay Active tương ứng với số từ."
          },
          {
            "en": "The greeting card price equals the Size price plus the handwriting surcharge.",
            "vi": "Giá thiệp bằng Giá Size cộng Phụ phí viết tay."
          },
          {
            "en": "The system saves the Handwritten Custom greeting card configuration to Checkout.",
            "vi": "Hệ thống lưu cấu hình Thiệp Custom dạng Viết tay vào Checkout."
          },
          {
            "en": "The system does not call AI at this step.",
            "vi": "Hệ thống không gọi AI tại bước này."
          }
        ]
      },
      {
        "id": "AC-005",
        "given": {
          "en": "The customer has selected a Template and Size for a Custom greeting card.",
          "vi": "Khách hàng đã chọn Template và Size cho Thiệp Custom."
        },
        "when": {
          "en": "The backend detects that the Template or Size is Inactive or soft-deleted.",
          "vi": "Backend phát hiện Template hoặc Size đã Inactive hoặc bị xóa mềm."
        },
        "then": {
          "en": "The system does not save the Custom greeting card configuration.",
          "vi": "Hệ thống không lưu cấu hình Thiệp Custom."
        },
        "and": [
          {
            "en": "The system does not use the unavailable Template or Size to calculate the price.",
            "vi": "Hệ thống không sử dụng Template hoặc Size không còn khả dụng để tính giá."
          },
          {
            "en": "The system asks the customer to select an available Template or Size.",
            "vi": "Hệ thống yêu cầu khách hàng chọn Template hoặc Size còn khả dụng."
          }
        ]
      },
      {
        "id": "AC-006",
        "given": {
          "en": "The customer has configured a valid Custom greeting card at Checkout.",
          "vi": "Khách hàng đã cấu hình Thiệp Custom hợp lệ tại Checkout."
        },
        "when": {
          "en": "The system saves the greeting card configuration successfully.",
          "vi": "Hệ thống lưu cấu hình thiệp thành công."
        },
        "then": {
          "en": "The system creates no AI Job, card image, or History record and records no generation usage.",
          "vi": "Hệ thống không tạo AI Job, không tạo ảnh thiệp, không tạo History record và không ghi nhận lượt generate."
        },
        "and": [
          {
            "en": "The Custom greeting card may only be generated after the Order is paid successfully.",
            "vi": "Thiệp Custom chỉ được phép tạo sau khi Order được thanh toán thành công."
          }
        ]
      }
    ]
  },
  {
    "id": "CARD-US-002",
    "title": {
      "en": "Complete Checkout and Payment",
      "vi": "Khách hàng hoàn tất Checkout và thanh toán Order"
    },
    "statement": {
      "en": "As a signed-in customer, I want to complete Checkout and pay for the Order, so that I can confirm the order and continue the processing steps corresponding to my greeting card choice.",
      "vi": "Là một khách hàng đã đăng nhập, tôi muốn hoàn tất Checkout và thanh toán Order, để xác nhận đơn hàng và tiếp tục các bước xử lý tương ứng với lựa chọn thiệp của mình."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The Checkout contains valid data.",
          "vi": "Checkout có dữ liệu hợp lệ."
        },
        "when": {
          "en": "The system completes Checkout.",
          "vi": "Hệ thống hoàn tất Checkout."
        },
        "then": {
          "en": "The system calculates the final total using the applicable Checkout components.",
          "vi": "Hệ thống tính tổng tiền cuối theo các thành phần áp dụng trong Checkout."
        },
        "and": [
          {
            "en": "The price saved for the Order is not changed by subsequent Admin price configuration updates.",
            "vi": "Giá được lưu cho Order không bị thay đổi bởi việc Admin cập nhật cấu hình giá sau đó."
          }
        ]
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The Checkout contains a new Custom greeting card configuration.",
          "vi": "Checkout chứa cấu hình Thiệp Custom mới."
        },
        "when": {
          "en": "The Order does not yet have Payment SUCCESS.",
          "vi": "Order chưa có Payment SUCCESS."
        },
        "then": {
          "en": "The system does not allow Custom greeting card generation.",
          "vi": "Hệ thống không cho phép tạo Thiệp Custom."
        },
        "and": [
          {
            "en": "No AI Job, card image, or History record is created.",
            "vi": "Không tạo AI Job, ảnh thiệp hoặc History record."
          }
        ]
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The Order contains a new Custom greeting card configuration.",
          "vi": "Order chứa cấu hình Thiệp Custom mới."
        },
        "when": {
          "en": "The Order payment is verified successfully.",
          "vi": "Payment của Order được xác minh thành công."
        },
        "then": {
          "en": "The system allows the customer to continue to Custom greeting card creation.",
          "vi": "Hệ thống cho phép khách hàng tiếp tục bước tạo Thiệp Custom."
        },
        "and": [
          {
            "en": "The system does not treat the Checkout configuration as an already generated card.",
            "vi": "Hệ thống không coi cấu hình tại Checkout là một thiệp đã generate."
          },
          {
            "en": "The customer starts AI card creation manually. The first generation counts toward the daily quota and is not allowed if the daily quota is exhausted.",
            "vi": "Khách hàng tự nhấn tạo thiệp bằng AI. Lần tạo đầu tiên tính vào quota ngày và không được thực hiện nếu đã hết lượt trong ngày."
          },
          {
            "en": "If the greeting is edited, its word count must remain within the selected and paid range.",
            "vi": "Nếu chỉnh sửa lời chúc, số từ phải nằm trong khoảng đã chọn và thanh toán."
          }
        ]
      },
      {
        "id": "AC-004",
        "given": {
          "en": "The Order has been created.",
          "vi": "Order đã được tạo."
        },
        "when": {
          "en": "Payment has not been verified successfully.",
          "vi": "Payment chưa được xác minh thành công."
        },
        "then": {
          "en": "The system does not process the Order as paid.",
          "vi": "Hệ thống không xử lý Order như đã thanh toán."
        },
        "and": []
      },
      {
        "id": "AC-005",
        "given": {
          "en": "Checkout has successfully created an Order from a valid completion request.",
          "vi": "Checkout đã tạo thành công một Order từ request hoàn tất hợp lệ."
        },
        "when": {
          "en": "The Checkout completion request is resubmitted.",
          "vi": "Request hoàn tất Checkout bị gửi lại."
        },
        "then": {
          "en": "The backend does not create another Order for the same Checkout.",
          "vi": "Backend không tạo thêm Order cho cùng Checkout."
        },
        "and": [
          {
            "en": "The system does not create duplicate Payments or greeting card associations outside the permitted business rules.",
            "vi": "Hệ thống không tạo trùng Payment hoặc liên kết thiệp ngoài nghiệp vụ cho phép."
          }
        ]
      },
      {
        "id": "AC-006",
        "given": {
          "en": "Checkout is valid and eligible for completion.",
          "vi": "Checkout hợp lệ và đủ điều kiện hoàn tất."
        },
        "when": {
          "en": "The system encounters an error while creating the Order or related data.",
          "vi": "Hệ thống gặp lỗi trong quá trình tạo Order hoặc dữ liệu liên quan."
        },
        "then": {
          "en": "The system does not leave an Order, Bill, or greeting card association in an incomplete or inconsistent state.",
          "vi": "Hệ thống không để lại Order, Bill hoặc liên kết thiệp ở trạng thái dở dang hoặc không đồng nhất."
        },
        "and": [
          {
            "en": "Checkout must not be marked complete if the Order was not created successfully.",
            "vi": "Checkout không được đánh dấu hoàn tất nếu Order chưa được tạo thành công."
          }
        ]
      }
    ]
  },
  {
    "id": "CARD-US-003",
    "title": {
      "en": "Regenerate Greeting Card After Payment",
      "vi": "Khách hàng tạo lại thiệp bằng AI trong bước tạo thiệp sau thanh toán"
    },
    "statement": {
      "en": "As a signed-in customer with a successfully paid Order containing a Custom greeting card, I want to regenerate the card with AI during post-payment card creation, so that I have more card image options before confirming.",
      "vi": "Là một khách hàng đã đăng nhập và có Order Thiệp Custom đã thanh toán thành công, tôi muốn tạo lại thiệp bằng AI trong bước tạo thiệp sau thanh toán, để có thêm lựa chọn ảnh thiệp phù hợp trước khi xác nhận."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The Order does not have Payment SUCCESS.",
          "vi": "Order chưa Payment SUCCESS."
        },
        "when": {
          "en": "The customer or client sends a Regenerate request.",
          "vi": "Khách hàng hoặc client gửi request Tạo lại."
        },
        "then": {
          "en": "The backend rejects the request.",
          "vi": "Backend từ chối request."
        },
        "and": [
          {
            "en": "No AI Job is created, AI service is not called, no History record is created, and no quota is deducted.",
            "vi": "Không tạo AI Job, không gọi AI service, không tạo History record và không trừ quota."
          }
        ]
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The backend receives a card Regenerate request from History.",
          "vi": "Backend nhận request Tạo lại thiệp từ History."
        },
        "when": {
          "en": "The request is processed.",
          "vi": "Request được xử lý."
        },
        "then": {
          "en": "The backend must reject the request.",
          "vi": "Backend phải từ chối request."
        },
        "and": [
          {
            "en": "No AI Job is created, AI service is not called, no new image or History record is created, and no quota is deducted.",
            "vi": "Không tạo AI Job, không gọi AI service, không tạo ảnh mới, không tạo History record và không trừ quota."
          }
        ]
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The customer selects \"Regenerate\" during post-payment Custom greeting card creation.",
          "vi": "Khách hàng chọn \"Tạo lại\" trong bước tạo Thiệp Custom sau thanh toán."
        },
        "when": {
          "en": "The backend accepts the request.",
          "vi": "Request được backend chấp nhận."
        },
        "then": {
          "en": "The system creates a new AI Job.",
          "vi": "Hệ thống tạo AI Job mới."
        },
        "and": [
          {
            "en": "The system records exactly 01 use against the daily quota and 01 use against the source flower design generation limit.",
            "vi": "Hệ thống ghi nhận đúng 01 lượt vào quota ngày và 01 lượt vào giới hạn generate của mẫu hoa nguồn."
          }
        ]
      },
      {
        "id": "AC-004",
        "given": {
          "en": "The customer edits the greeting card content before regenerating.",
          "vi": "Khách hàng chỉnh sửa Nội dung thiệp trước khi Tạo lại."
        },
        "when": {
          "en": "The edited content's word count is within the selected and paid range.",
          "vi": "Số từ của nội dung sau chỉnh sửa nằm trong khoảng đã chọn và thanh toán."
        },
        "then": {
          "en": "The system allows regeneration to continue when payment is successful, the request is made during Custom Card creation rather than from History, and both the daily and source flower design limits are satisfied.",
          "vi": "Hệ thống cho phép tiếp tục Tạo lại khi thanh toán thành công, yêu cầu được thực hiện trong lúc tạo Thiệp Custom thay vì từ History, và cả giới hạn ngày lẫn giới hạn của mẫu hoa nguồn đều được đáp ứng."
        },
        "and": []
      },
      {
        "id": "AC-005",
        "given": {
          "en": "The customer edits the greeting card content before regenerating.",
          "vi": "Khách hàng chỉnh sửa Nội dung thiệp trước khi Tạo lại."
        },
        "when": {
          "en": "The edited content's word count is outside the selected and paid range.",
          "vi": "Số từ của nội dung sau chỉnh sửa nằm ngoài khoảng đã chọn và thanh toán."
        },
        "then": {
          "en": "The system does not create an AI Job.",
          "vi": "Hệ thống không tạo AI Job."
        },
        "and": [
          {
            "en": "The system does not call AI service or deduct quota.",
            "vi": "Hệ thống không gọi AI service và không trừ quota."
          }
        ]
      },
      {
        "id": "AC-006",
        "given": {
          "en": "The Regenerate request has been accepted and quota has been deducted.",
          "vi": "Request Tạo lại đã được chấp nhận và đã trừ quota."
        },
        "when": {
          "en": "The AI Job fails after all retries and produces no valid output image.",
          "vi": "AI Job thất bại sau toàn bộ retry và không tạo được ảnh output hợp lệ."
        },
        "then": {
          "en": "The system creates no new History record.",
          "vi": "Hệ thống không tạo History record mới."
        },
        "and": [
          {
            "en": "The system refunds exactly 01 daily greeting card generation quota use and 01 card generation use against the flower design recorded for that AI Job.",
            "vi": "Hệ thống hoàn lại đúng 01 lượt quota tạo thiệp trong ngày và 01 lượt generate thiệp theo mẫu hoa đã ghi nhận cho AI Job đó."
          }
        ]
      }
    ]
  },
  {
    "id": "CARD-US-004",
    "title": {
      "en": "Reuse Greeting Card from History",
      "vi": "Khách hàng chọn thiệp từ History cho Checkout"
    },
    "statement": {
      "en": "As a signed-in customer completing Checkout, I want to select a previously generated card from History, so that I can use it for Checkout without calling AI to generate it again.",
      "vi": "Là một khách hàng đã đăng nhập và đang thực hiện Checkout, tôi muốn chọn lại một thiệp đã tạo trong History, để sử dụng thiệp đó cho Checkout mà không phải gọi AI tạo lại."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The card has a valid History record.",
          "vi": "thiệp đã có History record hợp lệ"
        },
        "when": {
          "en": "The customer selects the card for Checkout.",
          "vi": "khách hàng chọn thiệp cho Checkout"
        },
        "then": {
          "en": "The system does not call AI.",
          "vi": "hệ thống không gọi AI"
        },
        "and": [
          {
            "en": "No image is copied.",
            "vi": "không sao chép ảnh"
          },
          {
            "en": "No new History record is created.",
            "vi": "không tạo History record mới"
          },
          {
            "en": "Quota is unchanged.",
            "vi": "không thay đổi quota."
          }
        ],
        "title": {
          "en": "No AI call or quota impact",
          "vi": "Không gọi AI và không ảnh hưởng quota"
        }
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The card was linked to one or more Orders, belongs to the current customer, was generated from the same flower design as Checkout, and its image file remains available.",
          "vi": "Thiệp đã từng liên kết với một hoặc nhiều Order, thuộc khách hàng hiện tại, được tạo từ đúng mẫu hoa của Checkout và file ảnh còn khả dụng."
        },
        "when": {
          "en": "The customer selects the card for a new Checkout.",
          "vi": "khách hàng chọn thiệp cho Checkout mới"
        },
        "then": {
          "en": "The system still allows selection if the card belongs to the customer and the file remains available.",
          "vi": "hệ thống vẫn cho phép chọn nếu thiệp thuộc khách hàng và file còn khả dụng"
        },
        "and": [
          {
            "en": "Previous Orders and associations are unchanged.",
            "vi": "các Order và liên kết trước đó không bị thay đổi."
          }
        ],
        "title": {
          "en": "Reuse a previously ordered card",
          "vi": "Tái sử dụng thiệp đã từng đặt hàng"
        }
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The card's source Template is no longer available, but the card belongs to the same flower design as Checkout and the image file remains valid.",
          "vi": "Template nguồn của thiệp đã ngừng khả dụng nhưng thiệp thuộc đúng mẫu hoa của Checkout và file ảnh còn hợp lệ."
        },
        "when": {
          "en": "The customer selects the card again.",
          "vi": "Khách hàng chọn lại thiệp."
        },
        "then": {
          "en": "The system still allows the card to be attached to Checkout.",
          "vi": "Hệ thống vẫn cho phép gắn thiệp vào Checkout."
        },
        "and": [],
        "title": {
          "en": "Source Template no longer available",
          "vi": "Template nguồn không còn khả dụng"
        }
      },
      {
        "id": "AC-004",
        "given": {
          "en": "A History record still exists but the image file is missing or corrupt.",
          "vi": "History record còn tồn tại nhưng file ảnh mất hoặc hỏng"
        },
        "when": {
          "en": "The customer selects the card.",
          "vi": "khách hàng chọn thiệp"
        },
        "then": {
          "en": "The system does not attach the card to Checkout.",
          "vi": "hệ thống không gắn thiệp vào Checkout"
        },
        "and": [
          {
            "en": "The system displays “Image no longer available.”",
            "vi": "hiển thị “Ảnh không còn khả dụng.”"
          }
        ],
        "title": {
          "en": "Image file no longer available",
          "vi": "File ảnh không còn khả dụng"
        }
      },
      {
        "id": "AC-005",
        "given": {
          "en": "The card does not belong to the current customer or was generated from a different flower design than the Checkout flower design.",
          "vi": "Thiệp không thuộc khách hàng hiện tại hoặc được tạo từ mẫu hoa khác với mẫu hoa của Checkout."
        },
        "when": {
          "en": "The customer sends a card selection request using an ID or direct URL.",
          "vi": "Khách hàng gửi request chọn thiệp bằng ID hoặc URL trực tiếp."
        },
        "then": {
          "en": "The backend rejects the request.",
          "vi": "backend từ chối"
        },
        "and": [
          {
            "en": "The system does not attach the card to Checkout.",
            "vi": "Hệ thống không gắn thiệp vào Checkout."
          },
          {
            "en": "The system returns no image or sensitive metadata.",
            "vi": "Hệ thống không trả ảnh hoặc metadata nhạy cảm."
          }
        ],
        "title": {
          "en": "Ownership",
          "vi": "Ownership"
        }
      },
      {
        "id": "AC-006",
        "given": {
          "en": "The customer selects a valid card for Checkout.",
          "vi": "Khách hàng chọn một thiệp hợp lệ cho Checkout."
        },
        "when": {
          "en": "The card selection request is sent repeatedly.",
          "vi": "Request chọn thiệp bị gửi lặp lại."
        },
        "then": {
          "en": "The backend handles the request idempotently.",
          "vi": "Backend xử lý idempotent."
        },
        "and": [
          {
            "en": "No multiple temporary associations are created for the same card in Checkout.",
            "vi": "Không tạo nhiều liên kết tạm cho cùng một thiệp trong Checkout."
          },
          {
            "en": "History and quota are unchanged.",
            "vi": "Không thay đổi History hoặc quota."
          }
        ],
        "title": {
          "en": "Duplicate card selection request",
          "vi": "Request chọn thiệp bị gửi trùng"
        }
      }
    ]
  },
  {
    "id": "ADM-US-001",
    "title": {
      "en": "Configure Handwritten Card Surcharge",
      "vi": "Admin thêm cấu hình phụ phí thiệp viết tay"
    },
    "statement": {
      "en": "As an Admin authorized to manage card price configurations, I want to add a handwriting surcharge configuration by word-count range, so that the system can determine the correct surcharge for Calligraphy cards.",
      "vi": "Là một Admin có quyền quản lý cấu hình giá thiệp, tôi muốn thêm cấu hình phụ phí thiệp viết tay theo khoảng số lượng từ để hệ thống có thể xác định đúng phụ phí cho thiệp Calligraphy."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The Admin enters valid data and the word-count range does not overlap another Active configuration.",
          "vi": "Admin nhập dữ liệu hợp lệ và khoảng số lượng từ không chồng lấn với cấu hình Active khác."
        },
        "when": {
          "en": "The Admin selects Active status and saves.",
          "vi": "Admin chọn trạng thái Active và lưu."
        },
        "then": {
          "en": "The system creates a new Active configuration.",
          "vi": "Hệ thống tạo cấu hình mới ở trạng thái Active."
        },
        "and": [
          {
            "en": "The configuration is not soft-deleted.",
            "vi": "Cấu hình chưa bị xóa mềm."
          },
          {
            "en": "The system displays a successful creation message.",
            "vi": "Hệ thống thông báo thêm mới thành công."
          }
        ]
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The Admin enters valid data.",
          "vi": "Admin nhập dữ liệu hợp lệ."
        },
        "when": {
          "en": "The Admin selects Inactive status and saves.",
          "vi": "Admin chọn trạng thái Inactive và lưu."
        },
        "then": {
          "en": "The system creates a new configuration in Inactive status.",
          "vi": "Hệ thống tạo cấu hình mới ở trạng thái Inactive."
        },
        "and": [
          {
            "en": "The configuration is not soft-deleted.",
            "vi": "Cấu hình chưa bị xóa mềm."
          },
          {
            "en": "The configuration is not used to determine the surcharge for new Calligraphy cards.",
            "vi": "Cấu hình không được sử dụng để xác định phụ phí cho thiệp Calligraphy mới."
          }
        ]
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The Admin is adding a handwriting surcharge configuration.",
          "vi": "Admin đang thêm cấu hình phụ phí thiệp viết tay."
        },
        "when": {
          "en": "The starting word count is greater than the ending word count.",
          "vi": "Số lượng từ bắt đầu lớn hơn số lượng từ kết thúc."
        },
        "then": {
          "en": "The system must not create the configuration.",
          "vi": "Hệ thống không được tạo cấu hình."
        },
        "and": [
          {
            "en": "The system indicates that the starting word count exceeds the ending word count.",
            "vi": "Hệ thống cho biết số từ bắt đầu lớn hơn số từ kết thúc."
          }
        ]
      },
      {
        "id": "AC-004",
        "given": {
          "en": "An Active configuration that has not been soft-deleted already exists.",
          "vi": "Đã tồn tại một cấu hình Active chưa bị xóa mềm."
        },
        "when": {
          "en": "The Admin creates a new Active configuration with an overlapping word-count range.",
          "vi": "Admin tạo cấu hình Active mới có khoảng số lượng từ chồng lấn."
        },
        "then": {
          "en": "The system must not create the configuration.",
          "vi": "Hệ thống không được tạo cấu hình."
        },
        "and": [
          {
            "en": "The system must report the overlapping word-count range.",
            "vi": "Hệ thống phải thông báo khoảng số lượng từ bị chồng lấn."
          },
          {
            "en": "The system must display the conflicting Active configuration range so the Admin can identify and adjust the data.",
            "vi": "Hệ thống phải hiển thị khoảng cấu hình Active đang gây chồng lấn để Admin có thể xác định và điều chỉnh dữ liệu."
          }
        ]
      },
      {
        "id": "AC-005",
        "given": {
          "en": "The Admin is adding a handwriting surcharge configuration.",
          "vi": "Admin đang thêm cấu hình phụ phí thiệp viết tay."
        },
        "when": {
          "en": "The surcharge price is invalid or less than 0.",
          "vi": "Giá phụ phí không hợp lệ hoặc nhỏ hơn 0."
        },
        "then": {
          "en": "The system must not create the configuration.",
          "vi": "Hệ thống không được tạo cấu hình."
        },
        "and": [
          {
            "en": "The system indicates that the surcharge value is invalid or negative.",
            "vi": "Hệ thống cho biết giá phụ phí không hợp lệ hoặc bị âm."
          }
        ]
      }
    ]
  },
  {
    "id": "ADM-US-002",
    "title": {
      "en": "Manage Mockup Availability",
      "vi": "Admin chuyển trạng thái Mockup"
    },
    "statement": {
      "en": "As an Admin authorized to manage Mockups, I want to switch Mockups between Active and Inactive, so that I can control which Mockups may be displayed to customers during flower design initialization.",
      "vi": "Là một Admin có quyền quản lý Mockup, tôi muốn chuyển trạng thái Mockup giữa Hoạt động và Không hoạt động để kiểm soát Mockup nào được phép hiển thị cho khách hàng trong quy trình khởi tạo mẫu hoa."
    },
    "acceptanceCriteria": [
      {
        "id": "AC-001",
        "given": {
          "en": "The Mockup is Inactive.",
          "vi": "Mockup đang ở trạng thái Không hoạt động."
        },
        "when": {
          "en": "The customer accesses the Mockup selection step in flower design initialization.",
          "vi": "Khách hàng truy cập bước chọn Mockup trong quy trình khởi tạo mẫu hoa."
        },
        "then": {
          "en": "The system must not display that Mockup in the available Mockup list.",
          "vi": "Hệ thống không được hiển thị Mockup đó trong danh sách Mockup khả dụng."
        },
        "and": []
      },
      {
        "id": "AC-002",
        "given": {
          "en": "The customer selected a Mockup while it was Active, and it became Inactive before the request was completed.",
          "vi": "Khách hàng đã chọn Mockup khi còn Hoạt động và Mockup chuyển sang Không hoạt động trước khi yêu cầu hoàn thành."
        },
        "when": {
          "en": "The customer selects “Complete”.",
          "vi": "Khách hàng chọn “Hoàn thành”."
        },
        "then": {
          "en": "The system must recheck the Mockup status.",
          "vi": "Hệ thống phải kiểm tra lại trạng thái Mockup."
        },
        "and": [
          {
            "en": "A request must not be created with the Inactive Mockup.",
            "vi": "Không được tạo yêu cầu với Mockup đã Không hoạt động."
          },
          {
            "en": "The customer must be asked to select another Mockup.",
            "vi": "Phải yêu cầu khách hàng chọn Mockup khác."
          }
        ]
      },
      {
        "id": "AC-003",
        "given": {
          "en": "The user does not have Mockup management permission.",
          "vi": "Người dùng không có quyền quản lý Mockup."
        },
        "when": {
          "en": "The user sends a Mockup status change request.",
          "vi": "Người dùng gửi yêu cầu chuyển trạng thái Mockup."
        },
        "then": {
          "en": "The system must reject the request.",
          "vi": "Hệ thống phải từ chối yêu cầu."
        },
        "and": [
          {
            "en": "The Mockup status must not change.",
            "vi": "Không được thay đổi trạng thái Mockup."
          },
          {
            "en": "The system must indicate that the user lacks Mockup management permission.",
            "vi": "Hệ thống phải cho biết người dùng không có quyền quản lý Mockup."
          }
        ]
      },
      {
        "id": "AC-004",
        "given": {
          "en": "The system has only 01 Active Mockup that has not been soft-deleted.",
          "vi": "hệ thống chỉ còn 01 Mockup đang Hoạt động và chưa bị xóa mềm."
        },
        "when": {
          "en": "The Admin confirms switching that Mockup to Inactive.",
          "vi": "Admin xác nhận chuyển Mockup đó sang Không hoạt động."
        },
        "then": {
          "en": "The system does not update the Mockup status.",
          "vi": "Hệ thống không cập nhật trạng thái Mockup."
        },
        "and": [
          {
            "en": "The Mockup remains Active.",
            "vi": "Mockup giữ nguyên trạng thái Hoạt động."
          },
          {
            "en": "The system displays a message that at least 01 Active Mockup is required for customers to create flower designs.",
            "vi": "hệ thống hiển thị thông báo cần có ít nhất 01 Mockup Hoạt động để khách hàng có thể tạo mẫu hoa."
          }
        ],
        "title": {
          "en": "Prevent deactivation of the last Active Mockup",
          "vi": "Không cho chuyển Mockup Hoạt động cuối cùng sang Không hoạt động"
        }
      }
    ]
  }
];

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  })[character]);
}

function renderRequirements() {
  const root = document.querySelector('#requirements-root');
  if (!root) return;
  const localized = value => '<span data-text-vi="' + escapeHtml(value.vi) + '">' + escapeHtml(value.en) + '</span>';
  const clause = (label, value) => '<li><strong>' + label + '</strong>' + localized(value) + '</li>';
  const relatedRules = {
    'AI-US-001': ['BR-01', 'BR-02', 'BR-03'],
    'AI-US-002': ['BR-04', 'BR-05', 'BR-06', 'BR-07', 'BR-08'],
    'CARD-US-001': ['BR-051', 'BR-052', 'BR-053', 'BR-054'],
    'CARD-US-003': ['BR-044', 'BR-048', 'BR-272']
  };
  const ruleTargets = new Map([...document.querySelectorAll('tr[id^="rule-br-"]')]
    .map(row => [row.querySelector('th').textContent.trim(), row.id]));
  const rulesFor = story => {
    const links = (relatedRules[story.id] || []).filter(id => ruleTargets.has(id)).map(id =>
      '<a href="#' + ruleTargets.get(id) + '">' + id + '</a>');
    return links.length ? '<p class="related-rules"><span data-text-vi="Quy tắc liên quan">Related business rules</span> · ' + links.join(' · ') + '</p>' : '';
  };
  const analysisNote = story => story.id === 'AI-US-002'
    ? '<p class="related-rules"><span data-text-vi="Độ tương đồng của ảnh là kỳ vọng định tính. AC hiện kiểm tra đầu vào và tính chất minh họa.">Image similarity is a qualitative expectation. The AC checks the input and the illustrative nature of the result.</span></p>'
    : '';
  const renderStory = story => {
    const panelId = story.id + "-criteria";
    const criteria = story.acceptanceCriteria.map(ac => {
      const clauses = clause('Given', ac.given) + clause('When', ac.when) + clause('Then', ac.then)
        + ac.and.map(value => clause('And', value)).join('');
      return '<li class="acceptance-criterion" id="' + escapeHtml(story.id + '-' + ac.id) + '"><h5><code>' + escapeHtml(ac.id) + '</code>'
        + (ac.title ? localized(ac.title) : '') + '</h5><ul class="scenario-clauses">' + clauses + '</ul></li>';
    }).join('');
    return '<article class="requirement-card"><div class="requirement-card-heading"><code class="requirement-id">'
      + escapeHtml(story.id) + '</code><h4 class="requirement-title">' + localized(story.title) + '</h4></div>'
      + '<p class="requirement-statement">' + localized(story.statement) + '</p>'
      + rulesFor(story)
      + analysisNote(story)
      + '<button class="requirement-trigger" type="button" aria-expanded="false" aria-controls="' + panelId + '">'
      + '<span>Acceptance Criteria</span><span class="criteria-count">' + story.acceptanceCriteria.length + '</span>'
      + '<span class="requirement-icon" aria-hidden="true">+</span></button>'
      + '<div class="requirement-panel" id="' + panelId + '" hidden><ol class="acceptance-criteria">' + criteria + '</ol></div></article>';
  };
  const groups = [{ key: 'ai', prefix: 'AI-' }, { key: 'card', prefix: 'CARD-' }, { key: 'admin', prefix: 'ADM-' }];
  root.innerHTML = groups.map(({ key, prefix }, index) => {
    const stories = requirementStories.filter(story => story.id.startsWith(prefix)).map(renderStory).join('');
    return '<section id="requirements-' + key + '" role="tabpanel" aria-labelledby="requirements-tab-' + key
      + '" tabindex="0"' + (index ? ' hidden' : '') + '>' + stories + '</section>';
  }).join('');
  root.querySelectorAll('.requirement-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      document.getElementById(trigger.getAttribute('aria-controls')).hidden = expanded;
    });
  });
}

function initializeRequirementLinks() {
  const reveal = hash => {
    if (!/^#(?:rule-br-|(?:AI|CARD|ADM)-US-)/.test(hash)) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const panel = target.closest('[role="tabpanel"]');
    if (panel?.hidden) {
      document.getElementById(panel.getAttribute('aria-labelledby'))?.click();
    }
    const disclosure = target.closest('.requirement-panel');
    if (disclosure?.hidden) {
      document.querySelector('[aria-controls="' + disclosure.id + '"]')?.click();
    }
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.getAttribute('href'));
  });
  window.addEventListener('hashchange', () => reveal(window.location?.hash || ''));
  reveal(window.location?.hash || '');
}

function initializeContents() {
  const navigation = document.querySelector('.toc-sidebar');
  const toggle = document.querySelector('.toc-toggle');
  if (!navigation || !toggle) return;
  document.documentElement.classList.add('js');

  const setOpen = (open) => {
    navigation.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.querySelectorAll('.hero a[href="#contents"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const contents = document.getElementById('contents');
      setOpen(false);
      window.history.pushState(null, '', '#contents');
      contents.scrollIntoView({ behavior: 'instant', block: 'start' });
      contents.focus({ preventScroll: true });
      updateReadingState();
    });
  });
}

function initializeWorkstreamTabs(section) {
  const tablist = document.querySelector(`${section} [role="tablist"]`);
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const select = (selected) => {
    tabs.forEach((tab) => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(tabs[next]);
      tabs[next].focus();
    });
  });
  select(tabs[0]);
  tablist.hidden = false;
}

function updateReadingState() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  const progress = distance > 0 ? Math.min(100, (window.scrollY / distance) * 100) : 0;
  const bar = document.querySelector('#reading-progress');
  if (bar) bar.style.width = `${progress}%`;

  let current = 'overview';
  document.querySelectorAll('[data-section]').forEach((section) => {
    if (section.getBoundingClientRect().top <= 150) current = section.id;
  });
  if (distance > 0 && window.scrollY >= distance - 2) {
    const sections = document.querySelectorAll('[data-section]');
    current = sections[sections.length - 1]?.id || current;
  }
  document.querySelectorAll('.section-nav a').forEach((link) => {
    const active = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function initializeDiagramViewer() {
  const viewer = document.getElementById('diagram-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('img');
  const content = viewer.querySelector('.diagram-viewer-content');
  const zoom = viewer.querySelector('[data-diagram-zoom]');
  let trigger;
  const toggleZoom = () => {
    const zoomed = content.classList.toggle('is-zoomed');
    zoom.setAttribute('aria-pressed', String(zoomed));
  };
  document.querySelectorAll('.flower-diagram-link').forEach(link => {
    link.removeAttribute('target');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      event.preventDefault();
      trigger = link;
      image.src = link.getAttribute('href');
      image.alt = link.querySelector('img').alt;
      content.classList.remove('is-zoomed');
      zoom.setAttribute('aria-pressed', 'false');
      viewer.showModal();
      content.scrollTo(0, 0);
    });
  });
  zoom.addEventListener('click', toggleZoom);
  image.addEventListener('click', toggleZoom);
  viewer.querySelector('[data-diagram-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    image.removeAttribute('src');
    image.alt = '';
    trigger?.focus({ preventScroll: true });
  });
}

renderRequirements();
initializeDiagramViewer();
initializeLanguage();
initializeContents();
initializeWorkstreamTabs('#problem');
initializeWorkstreamTabs('#analysis');
initializeWorkstreamTabs('#requirements');
initializeWorkstreamTabs('#solution');
initializeRequirementLinks();
updateReadingState();
window.addEventListener('scroll', updateReadingState, { passive: true });
window.addEventListener('resize', updateReadingState);
